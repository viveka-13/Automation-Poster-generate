"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";
import { AssetService } from "@/lib/services/asset.service";
import { BrandService } from "@/lib/services/brand.service";
import { GeminiProvider } from "@/lib/ai/gemini";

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
      const aiProvider = new GeminiProvider();
      const designSpec = await aiProvider.generateDesignSpec(content, brand, platform);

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

      // Update Job status to 'designing' (ready for rendering phase)
      await supabase
        .from('poster_jobs')
        .update({ 
          status: 'designing',
          progress_message: 'Design specification created. Preparing for rendering.',
          progress_percent: 25
        })
        .eq('id', job.id);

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
