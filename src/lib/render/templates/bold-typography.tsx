/* eslint-disable @next/next/no-img-element */
import { RenderPosterInput } from "@/lib/types/rendering";
import { px, contrastText, dynamicFontSize } from "../components/shared";
import { Logo } from "../components/Logo";
import { Footer } from "../components/Footer";

/**
 * Bold Typography Template
 * 
 * Typography IS the primary visual element. The headline fills 60%+ of the canvas.
 * Background image, if present, is used ONLY as a highly faded texture (15% opacity, grayscale).
 * No feature strip. No feature blocks. Minimal supporting text.
 * 
 * Visual DNA: Swiss poster design, massive type, deliberate whitespace.
 */
export default function BoldTypographyTemplate(input: RenderPosterInput) {
  const { width: W, height: H, designSpec: spec, brand } = input;

  const headline = spec.content.headline || "";
  const subheadline = spec.content.subheadline || spec.content.body || "";
  const cta = spec.content.cta;

  const primaryColor = brand.primaryColor || "#0a0a0a";
  const accentColor = brand.accentColor || "#e94560";
  const textColor = contrastText(primaryColor);
  const accentTextColor = contrastText(accentColor);

  // Massive headline — dynamically sized based on character count
  const baseHeadlineSize = px(W, 0.14);
  const fontHeadline = dynamicFontSize(baseHeadlineSize, headline, 20, px(W, 0.08));
  const fontSub = px(W, 0.028);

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
      {/* Faded background texture — 15% opacity, grayscale */}
      {input.backgroundImageUrl && (
        <div style={{
          display: "flex",
          position: "absolute",
          top: 0, left: 0,
          width: W, height: H,
          opacity: 0.08,
        }}>
          <img
            src={input.backgroundImageUrl}
            alt=""
            style={{ width: "100%", height: "100%", objectFit: "cover", filter: "grayscale(100%)" }}
          />
        </div>
      )}

      {/* Content layer */}
      <div style={{
        display: "flex",
        flexDirection: "column",
        position: "relative",
        zIndex: 10,
        width: "100%",
        height: "100%",
        padding: `${px(H, 0.06)}px ${px(W, 0.08)}px`,
        justifyContent: "space-between",
      }}>

        {/* Top: Logo */}
        <div style={{ display: "flex" }}>
          <Logo logoUrl={input.logoUrl} brand={brand} W={W} H={H} textColor={textColor} />
        </div>

        {/* Center: Massive Headline — the hero */}
        <div style={{
          display: "flex",
          flexDirection: "column",
          flex: 1,
          justifyContent: "center",
          paddingTop: px(H, 0.04),
          paddingBottom: px(H, 0.04),
        }}>
          {/* Accent bar */}
          <div style={{
            display: "flex",
            width: px(W, 0.12),
            height: px(H, 0.006),
            backgroundColor: accentColor,
            marginBottom: px(H, 0.035),
          }} />

          <div style={{
            display: "flex",
            flexWrap: "wrap",
            fontSize: fontHeadline,
            fontWeight: 900,
            color: textColor,
            lineHeight: 0.95,
            textTransform: "uppercase",
            letterSpacing: "-2px",
          }}>
            {headline}
          </div>

          {subheadline && (
            <div style={{
              display: "flex",
              marginTop: px(H, 0.03),
              fontSize: fontSub,
              fontWeight: 400,
              color: textColor,
              opacity: 0.6,
              lineHeight: 1.4,
              maxWidth: px(W, 0.7),
            }}>
              {subheadline}
            </div>
          )}
        </div>

        {/* Bottom: CTA + Footer */}
        <div style={{ display: "flex", flexDirection: "column", gap: px(H, 0.025) }}>
          {cta && (
            <div style={{ display: "flex" }}>
              <div style={{
                display: "flex",
                backgroundColor: accentColor,
                color: accentTextColor,
                padding: `${px(H, 0.014)}px ${px(W, 0.07)}px`,
                fontSize: px(W, 0.028),
                fontWeight: 800,
                textTransform: "uppercase",
                letterSpacing: "0.1em",
              }}>
                {cta}
              </div>
            </div>
          )}

          <Footer brand={brand} W={W} H={H} bgColor="transparent" textColor={textColor} iconColor={textColor} heightRatio={0.06} variant="compact" />
        </div>
      </div>
    </div>
  );
}
