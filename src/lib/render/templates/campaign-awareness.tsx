/* eslint-disable @next/next/no-img-element */
import { RenderPosterInput } from "@/lib/types/rendering";
import { px, dynamicFontSize } from "../components/shared";
import { Logo } from "../components/Logo";
import { CTAButton } from "../components/CTAButton";
import { Footer } from "../components/Footer";

/**
 * Campaign Awareness Template
 * 
 * Emotional impact. A large statement centered. 
 * Heavy dark backdrop to make the image moody and the text pop.
 * Minimal supporting text. CTA at bottom.
 */
export default function CampaignAwarenessTemplate(input: RenderPosterInput) {
  const { width: W, height: H, designSpec: spec, brand, backgroundImageUrl, logoUrl } = input;

  const headline = spec.content.headline || "";
  const subheadline = spec.content.subheadline || spec.content.body || "";
  const cta = spec.content.cta;

  const primaryColor = brand.primaryColor || "#000000";
  const accentColor = brand.accentColor || "#FFC107";

  const sidePad = px(W, 0.1);

  const fontHeadline = dynamicFontSize(px(W, 0.08), headline, 20, px(W, 0.045));
  const fontSub = px(W, 0.024);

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
      {/* Background Image — Heavy vignette and darkened for emotional impact */}
      {backgroundImageUrl && (
        <div style={{
          display: "flex", position: "absolute", top: 0, left: 0, width: W, height: H, opacity: 0.6
        }}>
          <img src={backgroundImageUrl} alt="" style={{ width: "100%", height: "100%", objectFit: "cover", filter: "contrast(1.1) brightness(0.8)" }} />
        </div>
      )}
      
      {/* Overlay to ensure text readability */}
      <div style={{
        display: "flex", position: "absolute", top: 0, left: 0, width: W, height: H,
        background: `radial-gradient(circle at center, rgba(0,0,0,0.3) 0%, rgba(0,0,0,0.8) 100%)`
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
        
        {/* Top: Logo */}
        <div style={{ display: "flex", justifyContent: "center" }}>
          <Logo logoUrl={logoUrl} brand={brand} W={W} H={H} textColor="#ffffff" maxHeightRatio={0.08} />
        </div>

        {/* Center: The Statement */}
        <div style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          textAlign: "center",
          gap: px(H, 0.03),
        }}>
          <div style={{
            display: "flex",
            fontSize: fontHeadline,
            fontWeight: 900,
            color: "#ffffff",
            textTransform: "uppercase",
            lineHeight: 1.1,
            letterSpacing: "-1px",
            textShadow: "0 10px 30px rgba(0,0,0,0.8)",
          }}>
            "{headline}"
          </div>

          {subheadline && (
            <div style={{
              display: "flex",
              fontSize: fontSub,
              color: accentColor,
              fontWeight: 600,
              textShadow: "0 5px 15px rgba(0,0,0,0.5)",
              maxWidth: px(W, 0.8),
            }}>
              {subheadline}
            </div>
          )}
        </div>

        {/* Bottom: CTA + Footer */}
        <div style={{ display: "flex", flexDirection: "column", gap: px(H, 0.03) }}>
          {cta && (
            <div style={{ display: "flex", justifyContent: "center" }}>
              <CTAButton text={cta} W={W} H={H} bgColor={accentColor} textColor="#000" heightRatio={0.07} fontSizeRatio={0.024} />
            </div>
          )}
          <Footer brand={brand} W={W} H={H} bgColor="transparent" textColor="rgba(255,255,255,0.7)" iconColor="rgba(255,255,255,0.5)" heightRatio={0.04} variant="compact" />
        </div>
      </div>
    </div>
  );
}
