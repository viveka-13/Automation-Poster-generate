import * as React from "react";
import { RenderPosterInput } from "@/lib/types/rendering";
import CorporateHeroTemplate from "./corporate-hero";
import BoldTypographyTemplate from "./bold-typography";
import FullBleedPhotoTemplate from "./full-bleed-photo";
import EditorialMagazineTemplate from "./editorial-magazine";
import ProductSpotlightTemplate from "./product-spotlight";
import PromotionalSaleTemplate from "./promotional-sale";
import MinimalLuxuryTemplate from "./minimal-luxury";
import ProductGridTemplate from "./product-grid";
import CampaignAwarenessTemplate from "./campaign-awareness";
import EventPosterTemplate from "./event-poster";
import SplitEditorialTemplate from "./split-editorial";
import ModernCorporateTemplate from "./modern-corporate";
import VisualStorytellingTemplate from "./visual-storytelling";
import TechProductShowcaseTemplate from "./tech-product-showcase";
import LocalBusinessPromotionTemplate from "./local-business-promotion";

/**
 * Registry of available poster templates.
 */
export const TEMPLATE_REGISTRY: Record<string, (input: RenderPosterInput) => React.ReactElement> = {
  "corporate-hero": CorporateHeroTemplate,
  "bold-typography": BoldTypographyTemplate,
  "full-bleed-photo": FullBleedPhotoTemplate,
  "editorial-magazine": EditorialMagazineTemplate,
  "product-spotlight": ProductSpotlightTemplate,
  "promotional-sale": PromotionalSaleTemplate,
  "minimal-luxury": MinimalLuxuryTemplate,
  "product-grid": ProductGridTemplate,
  "campaign-awareness": CampaignAwarenessTemplate,
  "event-poster": EventPosterTemplate,
  "split-editorial": SplitEditorialTemplate,
  "modern-corporate": ModernCorporateTemplate,
  "visual-storytelling": VisualStorytellingTemplate,
  "tech-product-showcase": TechProductShowcaseTemplate,
  "local-business-promotion": LocalBusinessPromotionTemplate,
  // Mapping old legacy names to corporate hero for backward compatibility
  "master_marketing": CorporateHeroTemplate,
};

export const AVAILABLE_TEMPLATE_IDS = Object.keys(TEMPLATE_REGISTRY).filter(id => id !== "master_marketing");

/**
 * Selects and renders the appropriate layout based on the design specification.
 */
export function selectLayout(layoutType: string | undefined, input: RenderPosterInput): React.ReactElement {
  const templateId = layoutType || input.designSpec.layoutType || "corporate-hero";
  const TemplateComponent = TEMPLATE_REGISTRY[templateId] || CorporateHeroTemplate;
  
  return TemplateComponent(input);
}
