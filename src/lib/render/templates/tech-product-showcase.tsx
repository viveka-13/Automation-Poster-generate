/* eslint-disable @next/next/no-img-element */
import { RenderPosterInput } from "@/lib/types/rendering";
import { px, dynamicFontSize, fitFeatures, hexToRgba, truncate } from "../components/shared";
import { Logo } from "../components/Logo";
import { CTAButton } from "../components/CTAButton";
import { Footer } from "../components/Footer";

/**
 * Tech Product Showcase Template
 * 
 * Dark mode aesthetic, designed for tech products, SaaS dashboards, gadgets.
 * Dark background (#0a0a0a). Center-focused product image.
 * Horizontal feature strip at the bottom.
 */
export default function TechProductShowcaseTemplate(input: RenderPosterInput) {
  const { width: W, height: H, designSpec: spec, brand, backgroundImageUrl, logoUrl } = input;

  const headline = spec.content.headline || "";
  const subheadline = spec.content.subheadline || spec.content.body || "";
  const cta = spec.content.cta;
  const features = fitFeatures(spec.content.features, 3);

  const primaryColor = brand.primaryColor || "#0a0a0a";
  const accentColor = brand.accentColor || "#3b82f6"; // Default tech blue
  const bgColor = "#050505";

  const sidePad = px(W, 0.08);

  const fontHeadline = dynamicFontSize(px(W, 0.06), headline, 30, px(W, 0.035));
  const fontSub = px(W, 0.02);

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        width: W,
        height: H,
        backgroundColor: bgColor,
        fontFamily: "Inter",
        overflow: "hidden",
        position: "relative",
      }}
    >
      {/* Subtle radial glow behind the product image */}
      <div style={{
        display: "flex",
        position: "absolute",
        top: px(H, 0.3),
        left: px(W, 0.2),
        width: px(W, 0.6),
        height: px(W, 0.6),
        borderRadius: "50%",
        background: `radial-gradient(circle, ${hexToRgba(accentColor, 0.15)} 0%, transparent 70%)`,
        filter: "blur(60px)",
      }} />

      <div style={{
        display: "flex",
        flexDirection: "column",
        width: "100%",
        height: "100%",
        padding: `${px(H, 0.05)}px ${sidePad}px`,
        position: "relative",
        zIndex: 10,
      }}>
        
        {/* Header: Logo & Headline */}
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center" }}>
          <Logo logoUrl={logoUrl} brand={brand} W={W} H={H} textColor="#ffffff" maxHeightRatio={0.08} />
          
          <div style={{
            display: "flex",
            marginTop: px(H, 0.04),
            fontSize: fontHeadline,
            fontWeight: 800,
            color: "#ffffff",
            lineHeight: 1.1,
            letterSpacing: "-0.5px",
            textShadow: "0 4px 20px rgba(0,0,0,0.5)",
          }}>
            {headline}
          </div>

          {subheadline && (
            <div style={{
              display: "flex",
              marginTop: px(H, 0.015),
              fontSize: fontSub,
              color: "rgba(255,255,255,0.6)",
              fontWeight: 400,
              maxWidth: px(W, 0.7),
            }}>
              {subheadline}
            </div>
          )}
        </div>

        {/* Center: Product Image Container */}
        <div style={{
          display: "flex",
          flex: 1,
          marginTop: px(H, 0.04),
          marginBottom: px(H, 0.04),
          backgroundColor: "#111111",
          border: `1px solid rgba(255,255,255,0.05)`,
          borderRadius: px(W, 0.02),
          overflow: "hidden",
          boxShadow: `0 20px 50px rgba(0,0,0,0.4)`,
        }}>
          {backgroundImageUrl ? (
            <img src={backgroundImageUrl} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
          ) : (
            <div style={{ display: "flex", flex: 1, backgroundColor: hexToRgba(primaryColor, 0.2) }} />
          )}
        </div>

        {/* Bottom: Features, CTA, Footer */}
        <div style={{ display: "flex", flexDirection: "column", gap: px(H, 0.03) }}>
          
          {/* Horizontal Tech Features */}
          {features.length > 0 && (
            <div style={{
              display: "flex",
              flexDirection: "row",
              justifyContent: "space-between",
              borderTop: "1px solid rgba(255,255,255,0.1)",
              borderBottom: "1px solid rgba(255,255,255,0.1)",
              paddingTop: px(H, 0.02),
              paddingBottom: px(H, 0.02),
            }}>
              {features.map((f, i) => (
                <div key={i} style={{ display: "flex", flexDirection: "column", flex: 1, padding: `0 ${px(W, 0.02)}px` }}>
                  <div style={{ display: "flex", fontSize: px(W, 0.016), color: accentColor, fontWeight: 700, marginBottom: 2, textTransform: "uppercase", letterSpacing: "1px" }}>
                    {truncate(f.title, 20)}
                  </div>
                  <div style={{ display: "flex", fontSize: px(W, 0.014), color: "rgba(255,255,255,0.5)" }}>
                    {truncate(f.description, 40)}
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* CTA & Footer Inline */}
          <div style={{ display: "flex", flexDirection: "row", justifyContent: "space-between", alignItems: "center" }}>
            {cta && (
              <div style={{ display: "flex" }}>
                <CTAButton text={cta} W={W} H={H} bgColor={accentColor} textColor="#fff" heightRatio={0.055} fontSizeRatio={0.018} />
              </div>
            )}
            <div style={{ display: "flex", flex: 1, justifyContent: "flex-end" }}>
              <Footer brand={brand} W={W} H={H} bgColor="transparent" textColor="rgba(255,255,255,0.5)" iconColor="rgba(255,255,255,0.3)" heightRatio={0.04} variant="compact" />
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
