/* eslint-disable @next/next/no-img-element */
import { RenderPosterInput } from "@/lib/types/rendering";
import { px, hexToRgba, dynamicFontSize, fitFeatures, truncate } from "../components/shared";
import { Logo } from "../components/Logo";
import { Footer } from "../components/Footer";

/**
 * Split Editorial Template
 * 
 * STRICT 55/45 vertical split. Image fills the left column edge-to-edge.
 * Text sits entirely in the right column — ZERO text overlapping the image.
 * Accent stripe between columns. Editorial magazine-spread aesthetic.
 * 
 * Visual DNA: Architecture magazines, real estate brochures, corporate reports.
 */
export default function SplitEditorialTemplate(input: RenderPosterInput) {
  const { width: W, height: H, designSpec: spec, brand, backgroundImageUrl, logoUrl } = input;

  const headline = spec.content.headline || "";
  const subheadline = spec.content.subheadline || "";
  const body = spec.content.body || "";
  const cta = spec.content.cta;
  const features = fitFeatures(spec.content.features, 3);

  const primaryColor = brand.primaryColor || "#1a1a2e";
  const accentColor = brand.accentColor || "#e94560";
  const bgLight = "#F8F7F4";
  const textDark = "#1A1A1A";

  // Split: image 55%, text 45%
  const imageWidth = Math.round(W * 0.55);
  const textWidth = W - imageWidth;
  const textPad = px(textWidth, 0.12);

  const baseHeadline = px(W, 0.058);
  const fontHeadline = dynamicFontSize(baseHeadline, headline, 28, px(W, 0.038));
  const fontSub = px(W, 0.02);
  const fontBody = px(W, 0.017);

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "row",
        width: W,
        height: H,
        backgroundColor: bgLight,
        fontFamily: "Inter",
        overflow: "hidden",
      }}
    >
      {/* LEFT: Image Column — full bleed, no text */}
      <div style={{
        display: "flex",
        width: imageWidth,
        height: H,
        position: "relative",
        overflow: "hidden",
        backgroundColor: "#E8E4DD",
      }}>
        {backgroundImageUrl ? (
          <img src={backgroundImageUrl} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
        ) : (
          <div style={{ display: "flex", flex: 1, background: hexToRgba(primaryColor, 0.08) }} />
        )}
        {/* Accent stripe at the split edge */}
        <div style={{
          display: "flex",
          position: "absolute",
          top: 0, right: 0,
          width: px(W, 0.006),
          height: H,
          backgroundColor: accentColor,
        }} />
      </div>

      {/* RIGHT: Text Column — all content lives here */}
      <div style={{
        display: "flex",
        flexDirection: "column",
        width: textWidth,
        height: H,
        padding: `${px(H, 0.07)}px ${textPad}px`,
        justifyContent: "space-between",
      }}>
        {/* Logo top */}
        <div style={{ display: "flex", marginBottom: px(H, 0.05) }}>
          <Logo logoUrl={logoUrl} brand={brand} W={W} H={H} maxHeightRatio={0.08} maxWidthRatio={0.35} textColor={textDark} />
        </div>

        {/* Content area — vertically centered */}
        <div style={{ display: "flex", flexDirection: "column", flex: 1, justifyContent: "center" }}>
          {/* Small accent bar */}
          <div style={{
            display: "flex",
            width: px(W, 0.05),
            height: 3,
            backgroundColor: accentColor,
            marginBottom: px(H, 0.025),
          }} />

          {/* Headline */}
          <div style={{
            display: "flex",
            flexWrap: "wrap",
            fontSize: fontHeadline,
            fontWeight: 800,
            color: textDark,
            lineHeight: 1.05,
            textTransform: "uppercase",
            letterSpacing: "-1px",
            marginBottom: px(H, 0.015),
          }}>
            {headline}
          </div>

          {/* Subheadline */}
          {subheadline && (
            <div style={{
              display: "flex",
              fontSize: fontSub,
              color: accentColor,
              fontWeight: 500,
              fontStyle: "italic",
              marginBottom: px(H, 0.02),
            }}>
              {subheadline}
            </div>
          )}

          {/* Body */}
          {body && (
            <div style={{
              display: "flex",
              fontSize: fontBody,
              color: "#666",
              fontWeight: 400,
              lineHeight: 1.5,
              marginBottom: px(H, 0.025),
            }}>
              {truncate(body, 120)}
            </div>
          )}

          {/* Features — bullet points, title only */}
          {features.length > 0 && (
            <div style={{ display: "flex", flexDirection: "column", gap: px(H, 0.01), marginBottom: px(H, 0.025) }}>
              {features.map((feat, i) => (
                <div key={i} style={{ display: "flex", gap: px(W, 0.012), alignItems: "center" }}>
                  <div style={{ display: "flex", width: 5, height: 5, borderRadius: "50%", backgroundColor: accentColor, flexShrink: 0 }} />
                  <span style={{ display: "flex", fontSize: px(W, 0.016), color: textDark, fontWeight: 600 }}>
                    {truncate(feat.title, 30)}
                  </span>
                </div>
              ))}
            </div>
          )}

          {/* CTA — bordered, editorial style */}
          {cta && (
            <div style={{
              display: "flex",
              alignSelf: "flex-start",
              padding: `${px(H, 0.012)}px ${px(W, 0.05)}px`,
              border: `2px solid ${textDark}`,
              color: textDark,
              fontWeight: 700,
              fontSize: px(W, 0.018),
              textTransform: "uppercase",
              letterSpacing: "1px",
            }}>
              {cta}
            </div>
          )}
        </div>

        {/* Footer — compact */}
        <Footer brand={brand} W={W} H={H} bgColor="transparent" textColor="#999" iconColor="#bbb" heightRatio={0.05} variant="compact" />
      </div>
    </div>
  );
}
