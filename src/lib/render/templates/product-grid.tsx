/* eslint-disable @next/next/no-img-element */
import { RenderPosterInput } from "@/lib/types/rendering";
import { px, dynamicFontSize, fitFeatures, hexToRgba, truncate } from "../components/shared";
import { Logo } from "../components/Logo";
import { CTAButton } from "../components/CTAButton";
import { Footer } from "../components/Footer";
import { FeatureStrip } from "../components/FeatureStrip";

/**
 * Product Grid Template
 * 
 * Perfect for SaaS and feature-heavy products.
 * Top: Large headline + Subheadline + Hero Image (centered, contained)
 * Middle: 2x2 Feature Grid (structured, icons)
 * Bottom: CTA + Footer
 */
export default function ProductGridTemplate(input: RenderPosterInput) {
  const { width: W, height: H, designSpec: spec, brand, backgroundImageUrl, logoUrl } = input;

  const headline = spec.content.headline || "";
  const subheadline = spec.content.subheadline || spec.content.body || "";
  const cta = spec.content.cta;
  const features = fitFeatures(spec.content.features, 4);

  const primaryColor = brand.primaryColor || "#0b0f19";
  const accentColor = brand.accentColor || "#3b82f6";

  const sidePad = px(W, 0.08);

  const fontHeadline = dynamicFontSize(px(W, 0.06), headline, 25, px(W, 0.04));
  const fontSub = px(W, 0.022);

  // Top Area takes 50%
  const heroH = px(H, 0.45);

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        width: W,
        height: H,
        backgroundColor: "#ffffff",
        fontFamily: "Inter",
        overflow: "hidden",
      }}
    >
      {/* Top Half: Header & Hero Image */}
      <div style={{
        display: "flex",
        flexDirection: "column",
        width: W,
        height: heroH,
        backgroundColor: primaryColor,
        padding: `${px(H, 0.04)}px ${sidePad}px 0`,
        position: "relative",
      }}>
        {/* Logo */}
        <div style={{ display: "flex", justifyContent: "center", marginBottom: px(H, 0.03) }}>
          <Logo logoUrl={logoUrl} brand={brand} W={W} H={H} textColor="#ffffff" maxHeightRatio={0.08} />
        </div>

        {/* Text */}
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", zIndex: 10 }}>
          <div style={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "center",
            fontSize: fontHeadline,
            fontWeight: 800,
            color: "#ffffff",
            lineHeight: 1.1,
            letterSpacing: "-1px",
            marginBottom: px(H, 0.015),
          }}>
            {headline}
          </div>
          {subheadline && (
            <div style={{
              display: "flex",
              fontSize: fontSub,
              color: "rgba(255,255,255,0.7)",
              fontWeight: 400,
              maxWidth: px(W, 0.7),
            }}>
              {subheadline}
            </div>
          )}
        </div>

        {/* Hero Image — floating container breaking out of the primary color block */}
        <div style={{
          display: "flex",
          position: "absolute",
          bottom: -px(H, 0.05), // overlaps the bottom edge
          left: sidePad,
          right: sidePad,
          height: px(H, 0.22),
          backgroundColor: "#1a2235",
          borderRadius: px(W, 0.02),
          overflow: "hidden",
          boxShadow: "0 20px 40px rgba(0,0,0,0.15)",
        }}>
          {backgroundImageUrl ? (
            <img src={backgroundImageUrl} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
          ) : (
            <div style={{ display: "flex", flex: 1, backgroundColor: hexToRgba(accentColor, 0.15) }} />
          )}
        </div>
      </div>

      {/* Spacer to account for the overlapping image */}
      <div style={{ display: "flex", height: px(H, 0.08) }} />

      {/* Bottom Half: Feature Grid & CTA */}
      <div style={{
        display: "flex",
        flexDirection: "column",
        flex: 1,
        padding: `0 ${sidePad}px`,
      }}>
        
        {/* 2x2 Feature Grid */}
        <div style={{ display: "flex", flex: 1 }}>
          <FeatureStrip 
            features={features} 
            W={W} 
            H={H} 
            layout="grid-2x2" 
            bgColor="#ffffff" 
            titleColor="#111" 
            descColor="#666" 
            accentColor={accentColor} 
            heightRatio={0.25} 
          />
        </div>

        {/* CTA */}
        <div style={{ display: "flex", justifyContent: "center", marginTop: px(H, 0.02), marginBottom: px(H, 0.02) }}>
          <CTAButton text={cta} W={W} H={H} bgColor={accentColor} textColor="#ffffff" heightRatio={0.065} fontSizeRatio={0.022} />
        </div>
      </div>

      {/* Footer */}
      <Footer brand={brand} W={W} H={H} bgColor="#f8f9fa" textColor="#666" iconColor="#888" heightRatio={0.06} variant="compact" />
    </div>
  );
}
