/* eslint-disable @next/next/no-img-element */
import { RenderPosterInput } from "@/lib/types/rendering";
import { px, dynamicFontSize, fitFeatures, hexToRgba, truncate } from "../components/shared";
import { Logo } from "../components/Logo";
import { CTAButton } from "../components/CTAButton";
import { Footer } from "../components/Footer";

/**
 * Event Poster Template
 * 
 * Classic event hierarchy: 
 * Top: "Join us for..." / Label
 * Huge Event Name (Headline)
 * Center: Hero visual
 * Bottom: Date/Location (Subheadline) + Speakers/Topics (Features) + CTA
 */
export default function EventPosterTemplate(input: RenderPosterInput) {
  const { width: W, height: H, designSpec: spec, brand, backgroundImageUrl, logoUrl } = input;

  const headline = spec.content.headline || "EVENT NAME";
  const subheadline = spec.content.subheadline || "DATE • LOCATION";
  const cta = spec.content.cta || "REGISTER NOW";
  const features = fitFeatures(spec.content.features, 3);

  const primaryColor = brand.primaryColor || "#0a0a0a";
  const accentColor = brand.accentColor || "#FF3366";

  const sidePad = px(W, 0.08);

  const fontHeadline = dynamicFontSize(px(W, 0.085), headline, 20, px(W, 0.05));
  const fontSub = px(W, 0.022);

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        width: W,
        height: H,
        backgroundColor: primaryColor,
        fontFamily: "Inter",
        overflow: "hidden",
        position: "relative",
      }}
    >
      {/* Background Image — heavily dimmed to create a dramatic event backdrop */}
      {backgroundImageUrl && (
        <div style={{
          display: "flex", position: "absolute", top: 0, left: 0, width: W, height: H, opacity: 0.35
        }}>
          <img src={backgroundImageUrl} alt="" style={{ width: "100%", height: "100%", objectFit: "cover", filter: "contrast(1.1)" }} />
        </div>
      )}
      
      {/* Vignette Overlay */}
      <div style={{
        display: "flex", position: "absolute", top: 0, left: 0, width: W, height: H,
        background: `radial-gradient(circle at center, transparent 0%, ${primaryColor} 100%)`
      }} />

      {/* Content */}
      <div style={{
        display: "flex",
        flexDirection: "column",
        position: "relative",
        zIndex: 10,
        width: "100%",
        height: "100%",
        padding: `${px(H, 0.05)}px ${sidePad}px`,
        justifyContent: "space-between",
      }}>
        
        {/* Top Section: Logo + Event Name */}
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
          <Logo logoUrl={logoUrl} brand={brand} W={W} H={H} textColor="#ffffff" maxHeightRatio={0.08} />
          
          <div style={{
            display: "flex",
            marginTop: px(H, 0.04),
            fontSize: px(W, 0.016),
            color: accentColor,
            fontWeight: 700,
            letterSpacing: "0.2em",
            textTransform: "uppercase",
          }}>
            PRESENTS
          </div>

          <div style={{
            display: "flex",
            marginTop: px(H, 0.015),
            fontSize: fontHeadline,
            fontWeight: 900,
            color: "#ffffff",
            textTransform: "uppercase",
            textAlign: "center",
            lineHeight: 1.05,
            letterSpacing: "-1px",
            textShadow: "0 10px 30px rgba(0,0,0,0.5)",
          }}>
            {headline}
          </div>
        </div>

        {/* Center: Open Space for the Hero Visual to shine */}
        <div style={{ display: "flex", flex: 1 }} />

        {/* Bottom Section: Details, Speakers, CTA */}
        <div style={{
          display: "flex",
          flexDirection: "column",
          backgroundColor: hexToRgba(primaryColor, 0.85),
          backdropFilter: "blur(10px)",
          borderRadius: px(W, 0.02),
          padding: px(H, 0.03),
          gap: px(H, 0.02),
          border: `1px solid rgba(255,255,255,0.1)`,
        }}>
          {/* Subheadline (Date/Location) */}
          <div style={{
            display: "flex",
            fontSize: fontSub,
            color: accentColor,
            fontWeight: 700,
            textTransform: "uppercase",
            letterSpacing: "1px",
            justifyContent: "center",
            textAlign: "center",
          }}>
            {subheadline}
          </div>

          {/* Features (Speakers/Topics) */}
          {features.length > 0 && (
            <div style={{
              display: "flex",
              flexDirection: "row",
              justifyContent: "center",
              gap: px(W, 0.04),
              marginTop: px(H, 0.01),
              paddingTop: px(H, 0.015),
              borderTop: "1px solid rgba(255,255,255,0.1)",
            }}>
              {features.map((f, i) => (
                <div key={i} style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
                  <div style={{ display: "flex", fontSize: px(W, 0.018), fontWeight: 700, color: "#fff" }}>
                    {truncate(f.title, 20)}
                  </div>
                  <div style={{ display: "flex", fontSize: px(W, 0.014), color: "rgba(255,255,255,0.6)", marginTop: 2 }}>
                    {truncate(f.description, 25)}
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* CTA */}
          <div style={{ display: "flex", marginTop: px(H, 0.01) }}>
            <CTAButton text={cta} W={W} H={H} bgColor={accentColor} textColor="#fff" heightRatio={0.06} fontSizeRatio={0.022} />
          </div>
        </div>

        {/* Footer */}
        <div style={{ display: "flex", marginTop: px(H, 0.02) }}>
          <Footer brand={brand} W={W} H={H} bgColor="transparent" textColor="rgba(255,255,255,0.6)" iconColor="rgba(255,255,255,0.5)" heightRatio={0.04} variant="compact" />
        </div>
      </div>
    </div>
  );
}
