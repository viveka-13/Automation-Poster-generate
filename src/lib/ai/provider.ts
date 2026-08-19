import { DesignSpecification, CreativeBrief } from "@/lib/validations/design";

export interface AIProvider {
  /**
   * Translates the structured Creative Brief into a strict Design Specification.
   * Responsibilities:
   * 1. Extract content fields (headline, body, features, cta).
   * 2. Select an appropriate template from the registry (`layoutType`), avoiding recent templates.
   * 3. Set image requirements exactly as requested by the brief.
   * 4. Adhere strictly to the JSON schema.
   */
  generateDesignSpec(
    creativeBrief: CreativeBrief, 
    brandContext: Record<string, unknown>, 
    platform: string,
    recentTemplates?: string[]
  ): Promise<DesignSpecification>;
}
