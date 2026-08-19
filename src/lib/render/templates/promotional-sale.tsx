/* eslint-disable @next/next/no-img-element */
import { RenderPosterInput } from "@/lib/types/rendering";
import { px, dynamicFontSize, truncate } from "../components/shared";
import { Logo } from "../components/Logo";
import { CTAButton } from "../components/CTAButton";
import { Footer } from "../components/Footer";

/**
 * Promotional Sale Template
 * 
 * Offer is the MOST dominant text. High contrast, urgent colors.
 * Image is secondary or used as a clean backdrop.
 * Bold, punchy typography meant for immediate retail impact.
 */
export default function PromotionalSaleTemplate(input: RenderPosterInput) {
  const { width: W, height: H, designSpec: spec, brand, backgroundImageUrl, logoUrl } = input;

  const headline = spec.content.headline || "";
  const subheadline = spec.content.subheadline || "";
  const offer = spec.content.offer || "SPECIAL OFFER";
  const cta = spec.content.cta;

  const primaryColor = brand.primaryColor || "#111111";
  const accentColor = brand.accentColor || "#FF3B30"; // Default to a bold, urgent color

  const sidePad = px(W, 0.08);

  const baseOffer = px(W, 0.12);
  const fontOffer = dynamicFontSize(baseOffer, offer, 12, px(W, 0.07));
  const fontHeadline = px(W, 0.045);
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
      {/* Background Image — dimmed to let the offer pop */}
      {backgroundImageUrl && (
        <div style={{
          display: "flex", position: "absolute", top: 0, left: 0, width: W, height: H, opacity: 0.4
        }}>
          <img src={backgroundImageUrl} alt="" style={{ width: "100%", height: "100%", objectFit: "cover", filter: "contrast(1.2) saturate(1.2)" }} />
        </div>
      )}
      
      {/* Heavy gradient overlay */}
      <div style={{
        display: "flex", position: "absolute", top: 0, left: 0, width: W, height: H,
        background: `linear-gradient(to top, ${primaryColor} 0%, rgba(0,0,0,0.5) 40%, rgba(0,0,0,0.2) 100%)`
      }} />

      {/* Content */}
      <div style={{
        display: "flex",
        flexDirection: "column",
        position: "relative",
        zIndex: 10,
        width: "100%",
        height: "100%",
        padding: `${px(H, 0.06)}px ${sidePad}px`,
        justifyContent: "space-between",
      }}>
        
        {/* Top: Logo */}
        <div style={{ display: "flex" }}>
          <Logo logoUrl={logoUrl} brand={brand} W={W} H={H} textColor="#ffffff" />
        </div>

        {/* Center: The Offer */}
        <div style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          flex: 1,
          justifyContent: "center",
          gap: px(H, 0.015),
        }}>
          {/* Headline above offer */}
          <div style={{
            display: "flex",
            fontSize: fontHeadline,
            fontWeight: 800,
            color: "#ffffff",
            textTransform: "uppercase",
            letterSpacing: "2px",
            textAlign: "center",
          }}>
            {headline}
          </div>

          {/* MASSIVE Offer Badge */}
          <div style={{
            display: "flex",
            backgroundColor: accentColor,
            color: "#ffffff",
            padding: `${px(H, 0.01)}px ${px(W, 0.04)}px`,
            fontSize: fontOffer,
            fontWeight: 900,
            textTransform: "uppercase",
            lineHeight: 1,
            letterSpacing: "-1px",
            transform: "rotate(-2deg)",
            boxShadow: `0 10px 30px rgba(0,0,0,0.5)`,
          }}>
            {offer}
          </div>

          {/* Subheadline below offer */}
          {subheadline && (
            <div style={{
              display: "flex",
              marginTop: px(H, 0.02),
              fontSize: fontSub,
              fontWeight: 600,
              color: "#ffffff",
              opacity: 0.9,
              textAlign: "center",
              maxWidth: px(W, 0.7),
            }}>
              {subheadline}
            </div>
          )}
        </div>

        {/* Bottom: Urgent CTA */}
        <div style={{ display: "flex", flexDirection: "column", gap: px(H, 0.03) }}>
          <CTAButton text={cta} W={W} H={H} bgColor="#ffffff" textColor={primaryColor} heightRatio={0.09} fontSizeRatio={0.035} />
          <Footer brand={brand} W={W} H={H} bgColor="transparent" textColor="rgba(255,255,255,0.6)" iconColor="rgba(255,255,255,0.5)" heightRatio={0.05} variant="compact" />
        </div>
      </div>
    </div>
  );
}
