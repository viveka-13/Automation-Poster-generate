/* eslint-disable @next/next/no-img-element */
import { RenderPosterInput } from "@/lib/types/rendering";
import { px, dynamicFontSize, hexToRgba } from "../components/shared";
import { Logo } from "../components/Logo";
import { Footer } from "../components/Footer";

/**
 * Full-Bleed Photo Template
 * 
 * Full background photo covers entire canvas. Dark gradient overlay from bottom.
 * Minimal text clustered at bottom — headline + CTA only.
 * NO features. NO body text. The photo IS the poster.
 * 
 * Visual DNA: Cinematic campaigns, travel, lifestyle, atmosphere posters.
 */
export default function FullBleedPhotoTemplate(input: RenderPosterInput) {
  const { width: W, height: H, designSpec: spec, brand, backgroundImageUrl, logoUrl } = input;

  const headline = spec.content.headline || "";
  const subheadline = spec.content.subheadline || "";
  const cta = spec.content.cta;

  const accentColor = brand.accentColor || "#e94560";

  const baseHeadline = px(W, 0.075);
  const fontHeadline = dynamicFontSize(baseHeadline, headline, 30, px(W, 0.045));
  const fontSub = px(W, 0.022);

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        width: W,
        height: H,
        backgroundColor: "#0a0a0a",
        fontFamily: "Inter",
        overflow: "hidden",
        position: "relative",
      }}
    >
      {/* Full-bleed background image */}
      {backgroundImageUrl ? (
        <img
          src={backgroundImageUrl}
          alt=""
          style={{
            position: "absolute",
            top: 0, left: 0,
            width: W, height: H,
            objectFit: "cover",
          }}
        />
      ) : (
        <div style={{
          display: "flex",
          position: "absolute",
          top: 0, left: 0,
          width: W, height: H,
          background: `linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)`,
        }} />
      )}

      {/* Gradient overlay — stronger at bottom for text readability */}
      <div style={{
        display: "flex",
        position: "absolute",
        top: 0, left: 0,
        width: W, height: H,
        background: "linear-gradient(to bottom, rgba(0,0,0,0.1) 0%, rgba(0,0,0,0.15) 40%, rgba(0,0,0,0.65) 75%, rgba(0,0,0,0.85) 100%)",
      }} />

      {/* Content layer */}
      <div style={{
        display: "flex",
        flexDirection: "column",
        position: "relative",
        zIndex: 10,
        width: "100%",
        height: "100%",
        padding: `${px(H, 0.05)}px ${px(W, 0.07)}px`,
        justifyContent: "space-between",
      }}>

        {/* Top: Logo — small, top-left */}
        <div style={{ display: "flex" }}>
          <Logo logoUrl={logoUrl} brand={brand} W={W} H={H} maxHeightRatio={0.08} textColor="#ffffff" />
        </div>

        {/* Bottom cluster: headline + sub + CTA + footer */}
        <div style={{
          display: "flex",
          flexDirection: "column",
          gap: px(H, 0.015),
        }}>
          {/* Headline */}
          <div style={{
            display: "flex",
            flexWrap: "wrap",
            fontSize: fontHeadline,
            fontWeight: 800,
            color: "#ffffff",
            lineHeight: 1.05,
            textTransform: "uppercase",
            maxWidth: px(W, 0.85),
          }}>
            {headline}
          </div>

          {/* Subheadline — short */}
          {subheadline && (
            <div style={{
              display: "flex",
              fontSize: fontSub,
              fontWeight: 400,
              color: "rgba(255,255,255,0.75)",
              lineHeight: 1.4,
              maxWidth: px(W, 0.65),
            }}>
              {subheadline}
            </div>
          )}

          {/* CTA — pill button */}
          {cta && (
            <div style={{
              display: "flex",
              marginTop: px(H, 0.01),
            }}>
              <div style={{
                display: "flex",
                backgroundColor: accentColor,
                color: "#ffffff",
                padding: `${px(H, 0.013)}px ${px(W, 0.06)}px`,
                borderRadius: px(W, 0.005),
                fontSize: px(W, 0.024),
                fontWeight: 700,
                textTransform: "uppercase",
                letterSpacing: "0.08em",
              }}>
                {cta}
              </div>
            </div>
          )}

          {/* Footer — integrated, semi-transparent */}
          <Footer
            brand={brand}
            W={W}
            H={H}
            bgColor="transparent"
            textColor="rgba(255,255,255,0.5)"
            iconColor="rgba(255,255,255,0.4)"
            heightRatio={0.05}
            variant="compact"
          />
        </div>
      </div>
    </div>
  );
}
