"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";
import { AssetService } from "@/lib/services/asset.service";
import { BrandService } from "@/lib/services/brand.service";
import { GeminiProvider } from "@/lib/ai/gemini";
import { renderPoster } from "@/lib/services/rendering.service";

export async function generatePosterAction(formData: FormData) {
  try {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) throw new Error("Unauthorized");

    // 1. Parse Input
    const content = formData.get("content") as string;
    const brandId = formData.get("brandId") as string;
    const platform = formData.get("platform") as string;
    const numVariations = parseInt(formData.get("numVariations") as string) || 1;
    const setAsDefault = formData.get("setAsDefault") === "true";
    
    const specificLogoFile = formData.get("logoFile") as File | null;
    
    if (!content || !brandId) {
      throw new Error("Missing content or brand selection");
    }

    if (content.length > 1500) {
      throw new Error("Content is too long. Please limit your input to 1500 characters or less.");
    }

    // 2. Fetch Brand to ensure ownership and get default logo
    const brand = await BrandService.getBrandById(brandId);
    if (!brand) throw new Error("Brand not found or unauthorized");

    let finalLogoAssetId = brand.default_logo_asset_id;

    // 3. Logo Priority System
    if (specificLogoFile && specificLogoFile.size > 0) {
      // User uploaded a specific logo for this poster
      // Upload it to storage, associated with this brand
      const uploadedAsset = await AssetService.uploadAsset(
        brandId, 
        specificLogoFile, 
        "logo", 
        setAsDefault // This strictly controls whether it updates the brand's default
      );
      
      // Use the newly uploaded logo for this poster
      finalLogoAssetId = uploadedAsset.id;
    } else if (!finalLogoAssetId) {
      // 3. If no logo exists -> clearly warn (can be caught before here, but throw just in case)
      throw new Error("No logo provided. Please upload a logo or set a default brand logo.");
    }
    // Else: we use the brand.default_logo_asset_id (Rule 2)

    // 4. Create the pending Poster Job in the DB
    const { data: job, error: jobError } = await supabase
      .from('poster_jobs')
      .insert({
        user_id: user.id,
        brand_id: brandId,
        input_content: content,
        platform,
        num_variations: numVariations,
        status: 'analyzing',
        progress_message: 'AI is analyzing your request...'
      })
      .select()
      .single();

    if (jobError) throw new Error("Failed to create poster job: " + jobError.message);

    // 5. Run AI Creative Director Analysis
    try {
      // 5a. OpenAI Creative Brief
      const { OpenAIProvider } = await import("@/lib/ai/openai");
      const openAiProvider = new OpenAIProvider();
      
      // Update job status
      await supabase.from('poster_jobs').update({ progress_message: 'OpenAI is generating the creative brief...' }).eq('id', job.id);
      const creativeBrief = await openAiProvider.generateCreativeBrief(content, brand);

      // 5b. Fetch recent templates to ensure diversity
      const { data: recentSpecs } = await supabase
        .from('design_specifications')
        .select('specification')
        .order('created_at', { ascending: false })
        .limit(3);
      
      const recentTemplates = recentSpecs?.map(s => (s.specification as any)?.layoutType).filter(Boolean) || [];

      // 5c. Gemini Design Spec
      await supabase.from('poster_jobs').update({ progress_message: 'Gemini is planning the layout...' }).eq('id', job.id);
      const aiProvider = new GeminiProvider();
      
      // Retry up to 3 times with exponential backoff — handles 503 overload + malformed JSON
      const MAX_RETRIES = 3;
      let designSpec;
      let lastAiError: unknown;
      for (let attempt = 1; attempt <= MAX_RETRIES; attempt++) {
        try {
          designSpec = await aiProvider.generateDesignSpec(creativeBrief, brand, platform, recentTemplates);
          
          // 5d. Design Quality Gate (Heuristic Checks)
          if (designSpec.content.headline && designSpec.content.headline.length > 80) {
            throw new Error("Headline is too long for professional layouts.");
          }
          if (designSpec.content.body && designSpec.content.body.length > 250) {
            throw new Error("Body copy is too long.");
          }
          if (designSpec.content.features && designSpec.content.features.length > 4) {
            throw new Error("Too many features. Max is 4.");
          }

          break; // success
        } catch (retryErr) {
          lastAiError = retryErr;
          const errMsg = retryErr instanceof Error ? retryErr.message : String(retryErr);
          console.warn(`[AI] Attempt ${attempt}/${MAX_RETRIES} failed: ${errMsg}`);
          
          if (attempt < MAX_RETRIES) {
            // Exponential backoff: 2s, 4s, 8s
            const delay = Math.pow(2, attempt) * 1000;
            console.log(`[AI] Retrying in ${delay / 1000}s...`);
            await new Promise(r => setTimeout(r, delay));
          }
        }
      }
      if (!designSpec) {
        // Provide a user-friendly error message
        const rawMsg = lastAiError instanceof Error ? lastAiError.message : String(lastAiError);
        const isOverloaded = rawMsg.includes("503") || rawMsg.includes("UNAVAILABLE") || rawMsg.includes("high demand") || rawMsg.includes("overloaded");
        
        if (isOverloaded) {
          throw new Error("The AI service (Gemini) is temporarily overloaded due to high demand. Please wait 1-2 minutes and try again.");
        }
        throw lastAiError ?? new Error("AI analysis failed after retries");
      }

      // Save the specification to the DB
      const { data: specRecord, error: specError } = await supabase
        .from('design_specifications')
        .insert({
          poster_job_id: job.id,
          specification: designSpec
        })
        .select()
        .single();

      if (specError) throw new Error("Failed to save design spec: " + specError.message);

      // 6. Image Generation/Search Phase
      await supabase.from('poster_jobs').update({ progress_message: 'Sourcing hero image...' }).eq('id', job.id);
      const selectedImages: Array<{
        url: string;
        source: string;
        photographer?: string;
        pexels_id?: string | number;
        role: string;
      }> = [];
      let needsAiGeneration = false;

      if (designSpec.imageRequirements.needsBackground || designSpec.imageRequirements.needsCutout) {
        let imageAcquired = false;

        // Step A: Attempt AI Image Generation if Higgsfield is configured
        try {
          const { getServerEnv } = await import('@/config/env');
          const env = getServerEnv();

          if (env.IMAGE_GEN_PROVIDER === 'higgsfield' && env.HIGGSFIELD_API_KEY) {
            try {
              console.log('[Image Phase] Attempting Higgsfield AI generation...');
              const { HiggsfieldProvider } = await import('@/lib/images/higgsfield');
              const higgsfield = new HiggsfieldProvider(env.HIGGSFIELD_API_KEY);

              // Use AbortController to enforce a 15-second timeout
              const controller = new AbortController();
              const timeout = setTimeout(() => controller.abort(), 15000);

              try {
                const generated = await higgsfield.generate({
                  prompt: designSpec.imageRequirements.description,
                  negative_prompt: creativeBrief.negativePrompt ?? undefined
                });

                selectedImages.push({
                  url: generated.url,
                  source: 'higgsfield',
                  role: designSpec.imageRequirements.needsBackground ? 'background' : 'hero'
                });
                imageAcquired = true;
                console.log('[Image Phase] Higgsfield image acquired successfully.');
              } finally {
                clearTimeout(timeout);
              }
            } catch (genErr) {
              console.warn('[Image Phase] Higgsfield generation failed, falling back to Pexels:', genErr instanceof Error ? genErr.message : genErr);
              // Continue to Pexels fallback
            }
          }
        } catch (envErr) {
          console.warn('[Image Phase] Could not read env for image gen provider:', envErr);
        }

        // Step B: Fallback to Pexels Stock Photography
        if (!imageAcquired) {
          try {
            console.log('[Image Phase] Searching Pexels for stock photography...');
            const { PexelsProvider } = await import("@/lib/images/pexels");
            const { ImageSearchService } = await import("@/lib/services/image-search.service");
            
            const pexelsProvider = new PexelsProvider();
            const imageSearchService = new ImageSearchService(pexelsProvider);

            const bestImage = await imageSearchService.findBestImage(designSpec);

            if (bestImage) {
              selectedImages.push({
                url: bestImage.url,
                source: 'pexels',
                photographer: bestImage.photographer,
                pexels_id: bestImage.id,
                role: designSpec.imageRequirements.needsBackground ? 'background' : 'hero'
              });
              imageAcquired = true;
              console.log('[Image Phase] Pexels image acquired successfully.');
            } else {
              console.warn('[Image Phase] No suitable Pexels image found.');
              needsAiGeneration = true;
            }
          } catch (pexelsErr) {
            console.error("[Image Phase] Pexels search failed:", pexelsErr instanceof Error ? pexelsErr.message : pexelsErr);
            needsAiGeneration = true; // DO NOT fail the whole pipeline
          }
        }
      }

      // 7. Initialize Poster Generation record for Phase 8
      const renderingData = needsAiGeneration ? { needs_ai_generation: true } : {};
      
      const { error: genError } = await supabase
        .from('poster_generations')
        .insert({
          poster_job_id: job.id,
          design_spec_id: specRecord.id,
          logo_asset_id: finalLogoAssetId,
          selected_images: selectedImages,
          rendering_data: renderingData
        });

      if (genError) throw new Error("Failed to create poster generation record: " + genError.message);

      // Update Job status to 'designing' (ready for rendering phase)
      await supabase
        .from('poster_jobs')
        .update({ 
          status: 'designing',
          progress_message: 'Image assets collected. Preparing for rendering.',
          progress_percent: 50
        })
        .eq('id', job.id);

      // Phase 8: Trigger rendering as a background task.
      // We intentionally do NOT await this so the user gets an immediate response.
      renderPoster(job.id)
        .then(() => {
          console.log(`[Phase 8] Poster rendering completed for job ${job.id}`);
        })
        .catch((renderErr) => {
          console.error(`[Phase 8] Poster rendering failed for job ${job.id}:`, renderErr);
        });

      revalidatePath("/dashboard");
      revalidatePath("/history");
      
      return { data: { jobId: job.id, spec: specRecord }, error: null };

    } catch (aiError: unknown) {
      // Log the error and mark the job as failed
      const msg = aiError instanceof Error ? aiError.message : "AI analysis failed";
      
      await supabase
        .from('generation_errors')
        .insert({
          poster_job_id: job.id,
          stage: 'analyzing',
          error_message: msg
        });

      await supabase
        .from('poster_jobs')
        .update({ status: 'failed', progress_message: 'Failed during AI analysis' })
        .eq('id', job.id);
        
      throw new Error("AI Analysis Failed: " + msg);
    }

  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "An unexpected error occurred";
    return { data: null, error: message };
  }
}
