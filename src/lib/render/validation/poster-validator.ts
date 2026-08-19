import { RenderPosterInput } from "@/lib/types/rendering";
import { AVAILABLE_TEMPLATE_IDS } from "../templates/index";

export interface ValidationResult {
  isValid: boolean;
  errors: string[];
  repairedInput?: RenderPosterInput;
}

/**
 * Validates the input before attempting to render.
 * Mutates the input to auto-repair simple issues (like truncating strings that are way too long).
 */
export function validatePosterInput(input: RenderPosterInput): ValidationResult {
  const errors: string[] = [];
  
  // Clone input to allow repairs without mutating the original reference immediately if we don't want to
  const repaired = JSON.parse(JSON.stringify(input)) as RenderPosterInput;
  const spec = repaired.designSpec;

  // 1. Template validation
  const layout = spec.layoutType || "corporate-hero";
  if (!AVAILABLE_TEMPLATE_IDS.includes(layout) && layout !== "master_marketing") {
    errors.push(`Invalid layout template: ${layout}`);
    repaired.designSpec.layoutType = "corporate-hero"; // Auto-repair to fallback
  }

  // 2. Content validation
  if (!spec.content.headline) {
    errors.push("Missing headline");
    repaired.designSpec.content.headline = repaired.brand.name || "Special Offer";
  } else if (spec.content.headline.length > 100) {
    repaired.designSpec.content.headline = spec.content.headline.substring(0, 97) + "...";
  }

  if (spec.content.features && spec.content.features.length > 4) {
    repaired.designSpec.content.features = spec.content.features.slice(0, 4); // Max 4 features supported in UI
  }

  // 3. Resource validation
  if (repaired.designSpec.imageRequirements?.needsBackground && !repaired.backgroundImageUrl) {
    errors.push("Template requires background image but none was provided");
    // Can't auto repair this easily without a network call, but render templates handle missing images gracefully
  }

  return {
    isValid: errors.length === 0,
    errors,
    repairedInput: repaired,
  };
}
