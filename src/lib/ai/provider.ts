import { DesignSpecification } from "@/lib/validations/design";

export interface AIProvider {
  /**
   * Analyzes the poster request and returns a structured design specification
   */
  generateDesignSpec(
    content: string, 
    brandContext: Record<string, unknown>, 
    platform: string
  ): Promise<DesignSpecification>;
}
