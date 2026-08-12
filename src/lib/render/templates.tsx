/* eslint-disable @next/next/no-img-element */
/**
 * Professional Poster Layout Templates
 * 
 * Powered by Satori (next/og). Uses flexbox for all layouts.
 * Intelligent typography scaling, feature lists, and branding.
 */

import { RenderPosterInput } from "@/lib/types/rendering";

// ─── Helpers ───────────────────────────────────────────

function darken(hex: string, factor: number): string {
  const c = hex.replace("#", "");
  const num = parseInt(c.length === 3 ? c.split("").map(ch => ch + ch).join("") : c, 16);
  const r = Math.max(0, Math.round(((num >> 16) & 0xff) * (1 - factor)));
  const g = Math.max(0, Math.round(((num >> 8) & 0xff) * (1 - factor)));
  const b = Math.max(0, Math.round((num & 0xff) * (1 - factor)));
  return `#${((1 << 24) + (r << 16) + (g << 8) + b).toString(16).padStart(6, '0')}`;
}

function contrastText(bg: string): string {
  const c = bg.replace("#", "");
  const num = parseInt(c.length === 3 ? c.split("").map(ch => ch + ch).join("") : c, 16);
  const r = (num >> 16) & 0xff;
  const g = (num >> 8) & 0xff;
  const b = num & 0xff;
  const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  return luminance > 0.5 ? "#111111" : "#ffffff";
}

// Typography scales based on canvas width
const sizes = (w: number) => ({
  logo: Math.round(w * 0.15),
  headline: Math.round(w * 0.08),
  offer: Math.round(w * 0.06),
  subhead: Math.round(w * 0.035),
  body: Math.round(w * 0.024),
  featureTitle: Math.round(w * 0.028),
  featureBody: Math.round(w * 0.02),
  cta: Math.round(w * 0.03),
  footer: Math.round(w * 0.02),
  padding: Math.round(w * 0.06),
  gap: Math.round(w * 0.03),
});

// ─── Reusable Blocks ───────────────────────────────────

interface BlockProps { input: RenderPosterInput; invert?: boolean; align?: "left" | "center" | "right" }

function Logo({ input, align = "left" }: BlockProps) {
  if (!input.logoUrl) return null;
  const s = sizes(input.width);
  return (
    <div style={{ display: "flex", width: "100%", justifyContent: align === "center" ? "center" : align === "right" ? "flex-end" : "flex-start", marginBottom: s.gap }}>
      <img src={input.logoUrl} alt="Logo" style={{ objectFit: "contain", maxHeight: s.logo, maxWidth: s.logo * 2 }} />
    </div>
  );
}

function Headline({ input, invert, align = "left" }: BlockProps) {
  const { headline } = input.designSpec.content;
  if (!headline) return null;
  const s = sizes(input.width);
  const color = invert ? "#ffffff" : input.brand.primaryColor;
  return (
    <div style={{ display: "flex", fontSize: s.headline, fontWeight: 700, color, lineHeight: 1.1, marginBottom: s.gap / 2, textAlign: align, textTransform: "uppercase", letterSpacing: "-0.02em" }}>
      {headline}
    </div>
  );
}

function Offer({ input, invert, align = "left" }: BlockProps) {
  const { offer } = input.designSpec.content;
  if (!offer) return null;
  const s = sizes(input.width);
  const color = input.brand.accentColor;
  return (
    <div style={{ display: "flex", fontSize: s.offer, fontWeight: 700, color, marginBottom: s.gap / 2, textAlign: align }}>
      {offer}
    </div>
  );
}

function Subhead({ input, invert, align = "left" }: BlockProps) {
  const { subheadline } = input.designSpec.content;
  if (!subheadline) return null;
  const s = sizes(input.width);
  const color = invert ? "#e0e0e0" : "#444444";
  return (
    <div style={{ display: "flex", fontSize: s.subhead, fontWeight: 700, color, lineHeight: 1.3, marginBottom: s.gap, textAlign: align }}>
      {subheadline}
    </div>
  );
}

function Body({ input, invert, align = "left" }: BlockProps) {
  const { body } = input.designSpec.content;
  if (!body) return null;
  const s = sizes(input.width);
  const color = invert ? "#cccccc" : "#666666";
  return (
    <div style={{ display: "flex", fontSize: s.body, fontWeight: 400, color, lineHeight: 1.5, marginBottom: s.gap, textAlign: align }}>
      {body}
    </div>
  );
}

function FeaturesStrip({ input, invert }: BlockProps) {
  // @ts-expect-error (features is dynamically added to Zod, might complain here temporarily)
  const features = input.designSpec.content.features as Array<{title: string, description: string}> | undefined;
  if (!features || features.length === 0) return null;
  
  const s = sizes(input.width);
  const textColor = invert ? "#ffffff" : "#222222";
  const descColor = invert ? "#aaaaaa" : "#666666";
  const accent = input.brand.accentColor;

  return (
    <div style={{ display: "flex", flexDirection: "row", flexWrap: "wrap", gap: s.gap, marginTop: s.gap / 2, marginBottom: s.gap }}>
      {features.slice(0, 4).map((f, i) => (
        <div key={i} style={{ display: "flex", flexDirection: "column", width: "45%", gap: 8 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <div style={{ display: "flex", width: 12, height: 12, borderRadius: 6, backgroundColor: accent }} />
            <div style={{ display: "flex", fontSize: s.featureTitle, fontWeight: 700, color: textColor }}>{f.title}</div>
          </div>
          <div style={{ display: "flex", fontSize: s.featureBody, color: descColor, lineHeight: 1.4, paddingLeft: 24 }}>
            {f.description}
          </div>
        </div>
      ))}
    </div>
  );
}

function CTA({ input, align = "left" }: BlockProps) {
  const { cta } = input.designSpec.content;
  if (!cta) return null;
  const s = sizes(input.width);
  const bg = input.brand.accentColor;
  const color = contrastText(bg);
  
  return (
    <div style={{ display: "flex", width: "100%", justifyContent: align === "center" ? "center" : align === "right" ? "flex-end" : "flex-start", marginTop: s.gap }}>
      <div style={{ display: "flex", backgroundColor: bg, color, padding: `${s.gap/1.5}px ${s.gap*1.5}px`, borderRadius: s.gap * 2, fontSize: s.cta, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.05em" }}>
        {cta}
      </div>
    </div>
  );
}

function Footer({ input, invert }: BlockProps) {
  const { website, phone } = input.brand;
  if (!website && !phone) return null;
  
  const s = sizes(input.width);
  const color = invert ? "#aaaaaa" : "#888888";
  const bg = invert ? darken(input.brand.primaryColor, 0.5) : "#f5f5f5";

  return (
    <div style={{ display: "flex", width: "100%", flexDirection: "row", justifyContent: "space-between", alignItems: "center", padding: s.gap, backgroundColor: bg, color, fontSize: s.footer, fontWeight: 700, marginTop: "auto" }}>
      <div style={{ display: "flex" }}>{website || ""}</div>
      <div style={{ display: "flex" }}>{phone || ""}</div>
    </div>
  );
}

// ─── Layout Implementations ────────────────────────────

function LayoutCenterFocused(input: RenderPosterInput) {
  const s = sizes(input.width);
  return (
    <div style={{ display: "flex", flexDirection: "column", width: input.width, height: input.height, backgroundColor: input.brand.primaryColor }}>
      {input.backgroundImageUrl && (
        <img src={input.backgroundImageUrl} style={{ position: "absolute", top: 0, left: 0, width: input.width, height: input.height, objectFit: "cover", opacity: 0.3 }} />
      )}
      <div style={{ display: "flex", flexDirection: "column", width: "100%", height: "100%", padding: s.padding, justifyContent: "center", alignItems: "center", textAlign: "center" }}>
        <Logo input={input} align="center" />
        <Offer input={input} invert align="center" />
        <Headline input={input} invert align="center" />
        <Subhead input={input} invert align="center" />
        <Body input={input} invert align="center" />
        <FeaturesStrip input={input} invert />
        <CTA input={input} align="center" />
      </div>
      <Footer input={input} invert />
    </div>
  );
}

function LayoutSplitHorizontal(input: RenderPosterInput) {
  const s = sizes(input.width);
  const topHeight = Math.round(input.height * 0.45);
  return (
    <div style={{ display: "flex", flexDirection: "column", width: input.width, height: input.height, backgroundColor: "#ffffff" }}>
      <div style={{ display: "flex", width: "100%", height: topHeight, backgroundColor: input.brand.primaryColor, overflow: "hidden" }}>
        {input.backgroundImageUrl && (
          <img src={input.backgroundImageUrl} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
        )}
      </div>
      <div style={{ display: "flex", flexDirection: "column", width: "100%", flex: 1, padding: s.padding }}>
        <Logo input={input} align="left" />
        <Headline input={input} align="left" />
        <Offer input={input} align="left" />
        <Subhead input={input} align="left" />
        <Body input={input} align="left" />
        <FeaturesStrip input={input} />
        <CTA input={input} align="left" />
      </div>
      <Footer input={input} />
    </div>
  );
}

function LayoutSplitVertical(input: RenderPosterInput) {
  const s = sizes(input.width);
  const leftWidth = Math.round(input.width * 0.5);
  return (
    <div style={{ display: "flex", flexDirection: "row", width: input.width, height: input.height, backgroundColor: "#ffffff" }}>
      <div style={{ display: "flex", flexDirection: "column", width: leftWidth, height: "100%", padding: s.padding }}>
        <Logo input={input} align="left" />
        <div style={{ display: "flex", flexDirection: "column", flex: 1, justifyContent: "center" }}>
          <Headline input={input} align="left" />
          <Offer input={input} align="left" />
          <Subhead input={input} align="left" />
          <Body input={input} align="left" />
          <FeaturesStrip input={input} />
          <CTA input={input} align="left" />
        </div>
      </div>
      <div style={{ display: "flex", width: input.width - leftWidth, height: "100%", backgroundColor: input.brand.primaryColor }}>
        {input.backgroundImageUrl && (
          <img src={input.backgroundImageUrl} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
        )}
      </div>
    </div>
  );
}

function LayoutGrid(input: RenderPosterInput) {
  const s = sizes(input.width);
  const topHalf = Math.round(input.height * 0.55);
  return (
    <div style={{ display: "flex", flexDirection: "column", width: input.width, height: input.height, backgroundColor: "#f9f9f9" }}>
      <div style={{ display: "flex", flexDirection: "row", width: "100%", height: topHalf }}>
        <div style={{ display: "flex", flexDirection: "column", width: "50%", height: "100%", padding: s.padding, backgroundColor: input.brand.primaryColor, color: "#ffffff", justifyContent: "center" }}>
          <Logo input={input} align="left" />
          <Headline input={input} invert align="left" />
          <Offer input={input} invert align="left" />
          <Subhead input={input} invert align="left" />
          <CTA input={input} align="left" />
        </div>
        <div style={{ display: "flex", width: "50%", height: "100%" }}>
          {input.backgroundImageUrl && (
            <img src={input.backgroundImageUrl} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
          )}
        </div>
      </div>
      <div style={{ display: "flex", flexDirection: "column", width: "100%", flex: 1, padding: s.padding }}>
        <Body input={input} align="left" />
        <FeaturesStrip input={input} />
      </div>
      <Footer input={input} />
    </div>
  );
}

function LayoutAsymmetric(input: RenderPosterInput) {
  const s = sizes(input.width);
  return (
    <div style={{ display: "flex", flexDirection: "column", width: input.width, height: input.height, backgroundColor: input.brand.primaryColor }}>
      {input.backgroundImageUrl && (
        <img src={input.backgroundImageUrl} style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%", objectFit: "cover" }} />
      )}
      
      <div style={{ display: "flex", position: "absolute", top: s.padding, left: s.padding, width: Math.round(input.width * 0.65), backgroundColor: "rgba(255,255,255,0.95)", padding: s.padding, borderRadius: 24, flexDirection: "column", boxShadow: "0 20px 40px rgba(0,0,0,0.2)" }}>
        <Logo input={input} align="left" />
        <Headline input={input} align="left" />
        <Offer input={input} align="left" />
        <Subhead input={input} align="left" />
        <Body input={input} align="left" />
        <FeaturesStrip input={input} />
        <CTA input={input} align="left" />
      </div>
      
      <div style={{ display: "flex", position: "absolute", bottom: 0, left: 0, width: "100%" }}>
        <Footer input={input} invert />
      </div>
    </div>
  );
}

function LayoutBorderFrame(input: RenderPosterInput) {
  const s = sizes(input.width);
  const borderSize = Math.round(s.padding * 0.8);
  
  return (
    <div style={{ display: "flex", flexDirection: "column", width: input.width, height: input.height, backgroundColor: input.brand.primaryColor, padding: borderSize }}>
      <div style={{ display: "flex", flexDirection: "column", width: "100%", height: "100%", backgroundColor: "#ffffff", overflow: "hidden" }}>
        
        {input.backgroundImageUrl && (
          <div style={{ display: "flex", width: "100%", height: Math.round(input.height * 0.4) }}>
            <img src={input.backgroundImageUrl} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
          </div>
        )}

        <div style={{ display: "flex", flexDirection: "column", flex: 1, padding: s.padding }}>
          <Logo input={input} align="center" />
          <Headline input={input} align="center" />
          <Offer input={input} align="center" />
          <Subhead input={input} align="center" />
          
          <div style={{ display: "flex", height: s.gap }} />
          
          <Body input={input} align="center" />
          <FeaturesStrip input={input} />
          
          <div style={{ display: "flex", marginTop: "auto", width: "100%", justifyContent: "center" }}>
            <CTA input={input} align="center" />
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Export ────────────────────────────────────────────

export function selectLayout(layoutType: string, input: RenderPosterInput) {
  switch (layoutType) {
    case "center_focused": return <LayoutCenterFocused {...input} />;
    case "split_horizontal": return <LayoutSplitHorizontal {...input} />;
    case "split_vertical": return <LayoutSplitVertical {...input} />;
    case "grid": return <LayoutGrid {...input} />;
    case "asymmetric": return <LayoutAsymmetric {...input} />;
    case "border_frame": return <LayoutBorderFrame {...input} />;
    default: return <LayoutSplitHorizontal {...input} />;
  }
}
