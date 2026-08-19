/**
 * Phase 8 – Deterministic Poster Rendering Service.
 *
 * Converts DesignSpecification + brand data + images into a final PNG
 * using `next/og` (Satori + Resvg) and uploads the result to Supabase Storage.
 */

import { ImageResponse } from "next/og";
import { createClient } from "@/lib/supabase/server";
import { RenderPosterInput, PLATFORM_DIMENSIONS } from "@/lib/types/rendering";
import { selectLayout } from "@/lib/render/templates";
import { v4 as uuidv4 } from "uuid";
import sharp from "sharp";

// ─── Font Loading ──────────────────────────────────────

let fontCache: ArrayBuffer | null = null;

async function loadFont(): Promise<ArrayBuffer> {
  if (fontCache) return fontCache;
  // Use Google Fonts CDN to fetch Inter Bold (weight 700)
  const fontUrl =
    "https://fonts.gstatic.com/s/inter/v20/UcCO3FwrK3iLTeHuS_nVMrMxCp50SjIw2boKoduKmMEVuFuYMZg.ttf";
  const res = await fetch(fontUrl);
  if (!res.ok) throw new Error("Failed to fetch font from Google Fonts");
  fontCache = await res.arrayBuffer();
  return fontCache;
}

interface ImageOptimizeOptions {
  width?: number;
  height?: number;
  format?: 'png' | 'jpeg';
}

/**
 * Fetch an image URL, resize/compress it using Sharp, and convert it to a Base64 URL.
 * This prevents massive high-res images from blowing up the SVG XML size past Satori's 10MB limit.
 */
async function getBase64ImageUrl(
  url: string | undefined,
  options: ImageOptimizeOptions = {}
): Promise<string | undefined> {
  if (!url) return undefined;
  try {
    const res = await fetch(url);
    if (!res.ok) return undefined;
    const arrayBuffer = await res.arrayBuffer();
    
    let pipeline = sharp(arrayBuffer);
    
    // Resize if requested
    if (options.width || options.height) {
      pipeline = pipeline.resize({
        width: options.width,
        height: options.height,
        fit: "cover",
        withoutEnlargement: true,
      });
    }

    // Compress based on format
    const format = options.format || 'png';
    let mimeType = 'image/png';
    if (format === 'jpeg') {
      pipeline = pipeline.jpeg({ quality: 80 });
      mimeType = 'image/jpeg';
    } else {
      pipeline = pipeline.png({ compressionLevel: 9 });
    }

    const buffer = await pipeline.toBuffer();
    const base64 = buffer.toString("base64");
    return `data:${mimeType};base64,${base64}`;
  } catch (err) {
    console.error("Failed to convert/optimize image to base64:", err);
    return url; // fallback to original URL
  }
}

// ─── Core Render Function ──────────────────────────────

/**
 * Render a poster to a PNG ArrayBuffer.
 * Does NOT interact with the database – pure rendering logic.
 */
export async function renderPosterToBuffer(
  input: RenderPosterInput
): Promise<ArrayBuffer> {
  // Validate inputs
  if (!input.designSpec?.content?.headline) {
    throw new Error("Rendering error: DesignSpecification is missing a headline.");
  }
  if (input.width < 100 || input.height < 100) {
    throw new Error(`Rendering error: Invalid dimensions ${input.width}x${input.height}`);
  }

  const fontData = await loadFont();
  const element = selectLayout(input.designSpec.layoutType, input);

  const response = new ImageResponse(element, {
    width: input.width,
    height: input.height,
    fonts: [
      {
        name: "Inter",
        data: fontData,
        style: "normal",
        weight: 700,
      },
    ],
  });

  return response.arrayBuffer();
}

// ─── Orchestrator ──────────────────────────────────────

/**
 * Full rendering pipeline: fetch data → render → upload → update DB.
 * Called from the server action after Phase 7 completes.
 */
export async function renderPoster(jobId: string): Promise<void> {
  const supabase = await createClient();

  try {
    // 1. Update status to "rendering"
    await supabase
      .from("poster_jobs")
      .update({
        status: "rendering",
        progress_message: "Rendering poster image…",
        progress_percent: 60,
      })
      .eq("id", jobId);

    // 2. Fetch the poster job
    const { data: job, error: jobErr } = await supabase
      .from("poster_jobs")
      .select("*, brands(*)")
      .eq("id", jobId)
      .single();

    if (jobErr || !job) throw new Error("Job not found: " + (jobErr?.message || "unknown"));

    // 3. Fetch the design specification
    const { data: specRow, error: specErr } = await supabase
      .from("design_specifications")
      .select("*")
      .eq("poster_job_id", jobId)
      .order("created_at", { ascending: false })
      .limit(1)
      .single();

    if (specErr || !specRow) throw new Error("Design specification not found: " + (specErr?.message || "unknown"));

    // 4. Fetch the poster generation record
    const { data: genRow, error: genErr } = await supabase
      .from("poster_generations")
      .select("*")
      .eq("poster_job_id", jobId)
      .order("created_at", { ascending: false })
      .limit(1)
      .single();

    if (genErr || !genRow) throw new Error("Poster generation record not found: " + (genErr?.message || "unknown"));

    // 5. Resolve dimensions
    const platformKey = job.platform || "instagram_portrait";
    const dims = PLATFORM_DIMENSIONS[platformKey] || { width: job.requested_width || 1080, height: job.requested_height || 1350 };

    // 6. Resolve logo URL (resizing to max-width 300 to keep it lightweight)
    let logoUrl: string | undefined;
    if (genRow.logo_asset_id) {
      const { data: logoAsset } = await supabase
        .from("brand_assets")
        .select("file_url")
        .eq("id", genRow.logo_asset_id)
        .single();
      logoUrl = await getBase64ImageUrl(logoAsset?.file_url || undefined, { width: 300, format: 'png' });
    }

    // 7. Resolve background image URL from selected_images (resizing to fit canvas and converting to highly-compressed JPEG)
    let backgroundImageUrl: string | undefined;
    const selectedImages = genRow.selected_images as Array<{ url?: string }> | null;
    if (selectedImages && selectedImages.length > 0 && selectedImages[0].url) {
      backgroundImageUrl = await getBase64ImageUrl(selectedImages[0].url, {
        width: dims.width,
        height: dims.height,
        format: 'jpeg'
      });
    }

    // Check for the needs_ai_generation flag
    const renderingData = genRow.rendering_data as Record<string, unknown> | null;
    if (!backgroundImageUrl && renderingData?.needs_ai_generation) {
      throw new Error(
        "No background image available. AI image generation is not yet implemented (planned for a future phase). " +
        "Please try again with different search terms so Pexels can find a suitable image."
      );
    }

    // 8. Build the RenderPosterInput
    const brand = Array.isArray(job.brands) ? job.brands[0] : job.brands;
    
    // Parse contact_info if it's a JSON string or object
    let phone: string | undefined;
    let email: string | undefined;
    try {
      if (brand?.contact_info) {
        const ci = typeof brand.contact_info === 'string' 
          ? JSON.parse(brand.contact_info) 
          : brand.contact_info;
        phone = ci.phone;
        email = ci.email;
      }
    } catch(e) {}

    const rawInput: RenderPosterInput = {
      jobId,
      generationId: genRow.id,
      width: dims.width,
      height: dims.height,
      brand: {
        name: brand?.name || "Brand",
        primaryColor: brand?.primary_color || "#1a1a2e",
        secondaryColor: brand?.secondary_color || "#16213e",
        accentColor: brand?.accent_color || "#e94560",
        website: brand?.website || undefined,
        phone,
        email,
      },
      logoUrl,
      backgroundImageUrl,
      designSpec: specRow.specification,
    };

    // Update progress: Validating
    await supabase
      .from("poster_jobs")
      .update({ progress_percent: 65, progress_message: "Validating content and layout…" })
      .eq("id", jobId);

    // Validate and auto-repair input
    const { validatePosterInput } = await import('@/lib/render/validation/poster-validator');
    const validation = validatePosterInput(rawInput);
    
    if (validation.errors.length > 0) {
      console.warn(`[RenderingService] Validation caught errors: ${validation.errors.join(", ")}. Auto-repaired.`);
    }
    
    const input = validation.repairedInput || rawInput;

    // Update progress: Rendering
    await supabase
      .from("poster_jobs")
      .update({ progress_percent: 70, progress_message: "Compositing poster layout…" })
      .eq("id", jobId);

    // 9. Render
    const pngBuffer = await renderPosterToBuffer(input);
    const pngUint8 = new Uint8Array(pngBuffer);

    // Verify the buffer is actually a PNG
    if (pngUint8.length < 100) {
      throw new Error("Rendering produced an empty or invalid PNG buffer.");
    }

    // Update progress
    await supabase
      .from("poster_jobs")
      .update({ progress_percent: 85, progress_message: "Uploading to storage…" })
      .eq("id", jobId);

    // 10. Upload to Supabase Storage
    const fileName = `${job.user_id}/${jobId}/${uuidv4()}.png`;
    const { error: uploadErr } = await supabase.storage
      .from("posters")
      .upload(fileName, pngUint8, {
        contentType: "image/png",
        cacheControl: "3600",
        upsert: false,
      });

    if (uploadErr) throw new Error("Storage upload failed: " + uploadErr.message);

    // 11. Get public URL
    const { data: { publicUrl } } = supabase.storage
      .from("posters")
      .getPublicUrl(fileName);

    if (!publicUrl) throw new Error("Could not generate public URL for uploaded poster.");

    // 12. Update poster_generations record
    await supabase
      .from("poster_generations")
      .update({
        final_url: publicUrl,
        thumbnail_url: publicUrl, // Use the same image as thumbnail for now
        width: dims.width,
        height: dims.height,
        format: "png",
      })
      .eq("id", genRow.id);

    // 13. Mark job as completed
    await supabase
      .from("poster_jobs")
      .update({
        status: "completed",
        progress_message: "Poster rendered successfully!",
        progress_percent: 100,
      })
      .eq("id", jobId);

  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Unknown rendering error";
    console.error(`[RenderingService] Failed to render poster for job ${jobId}:`, message);

    // Log error to generation_errors
    await supabase
      .from("generation_errors")
      .insert({
        poster_job_id: jobId,
        stage: "rendering",
        error_message: message,
      });

    // Mark job as failed
    await supabase
      .from("poster_jobs")
      .update({
        status: "failed",
        progress_message: `Rendering failed: ${message}`,
      })
      .eq("id", jobId);
  }
}
