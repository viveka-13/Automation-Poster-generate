/* eslint-disable @next/next/no-img-element */
import { RenderPosterInput } from "@/lib/types/rendering";
import { px, hexToRgba, dynamicFontSize } from "../components/shared";
import { Logo } from "../components/Logo";
import { Footer } from "../components/Footer";

/**
 * Minimal Luxury Template
 * 
 * Maximum whitespace. Centered elegant typography. One dominant image.
 * NO feature blocks. NO body text. Light background (#FAFAFA).
 * Thin accent lines as only decorative element.
 * 
 * Visual DNA: Luxury fashion editorials, Chanel, Cartier, premium retail.
 */
export default function MinimalLuxuryTemplate(input: RenderPosterInput) {
  const { width: W, height: H, designSpec: spec, brand, backgroundImageUrl, logoUrl } = input;

  const headline = spec.content.headline || "";
  const subheadline = spec.content.subheadline || "";
  const cta = spec.content.cta;

  const accentColor = brand.accentColor || "#C9A96E";
  const bgColor = "#FAFAFA";
  const textDark = "#1A1A1A";

  const baseHeadline = px(W, 0.058);
  const fontHeadline = dynamicFontSize(baseHeadline, headline, 30, px(W, 0.036));
  const fontSub = px(W, 0.02);
  const fontCta = px(W, 0.018);

  // Image takes generous center space
  const imgHeight = px(H, 0.42);
  const sidePad = px(W, 0.12);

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
        alignItems: "center",
      }}
    >
      {/* Top: Generous whitespace + small centered logo */}
      <div style={{
        display: "flex",
        justifyContent: "center",
        paddingTop: px(H, 0.08),
        paddingBottom: px(H, 0.04),
      }}>
        <Logo logoUrl={logoUrl} brand={brand} W={W} H={H} maxHeightRatio={0.08} maxWidthRatio={0.35} textColor={textDark} />
      </div>

      {/* Thin accent line */}
      <div style={{ display: "flex", width: px(W, 0.08), height: 1, backgroundColor: accentColor, marginBottom: px(H, 0.05) }} />

      {/* Headline — centered, light weight, generous spacing */}
      <div style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        paddingLeft: sidePad,
        paddingRight: sidePad,
        marginBottom: px(H, 0.04),
      }}>
        <div style={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center",
          fontSize: fontHeadline,
          fontWeight: 300,
          color: textDark,
          lineHeight: 1.2,
          textAlign: "center",
          letterSpacing: "3px",
          textTransform: "uppercase",
        }}>
          {headline}
        </div>
        {subheadline && (
          <div style={{
            display: "flex",
            marginTop: px(H, 0.018),
            fontSize: fontSub,
            color: accentColor,
            fontWeight: 400,
            fontStyle: "italic",
            letterSpacing: "1px",
            textAlign: "center",
          }}>
            {subheadline}
          </div>
        )}
      </div>

      {/* Dominant image — clean rectangle with generous margins */}
      <div style={{
        display: "flex",
        width: W - 2 * sidePad,
        height: imgHeight,
        backgroundColor: "#EDEDED",
        overflow: "hidden",
      }}>
        {backgroundImageUrl ? (
          <img src={backgroundImageUrl} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
        ) : (
          <div style={{ display: "flex", flex: 1, background: hexToRgba(accentColor, 0.06) }} />
        )}
      </div>

      {/* Spacer — pushes CTA and footer down */}
      <div style={{ display: "flex", flex: 1 }} />

      {/* CTA — understated luxury: bordered, not filled */}
      {cta && (
        <div style={{
          display: "flex",
          padding: `${px(H, 0.012)}px ${px(W, 0.08)}px`,
          border: `1.5px solid ${textDark}`,
          color: textDark,
          fontWeight: 500,
          fontSize: fontCta,
          letterSpacing: "2.5px",
          textTransform: "uppercase",
          marginBottom: px(H, 0.04),
        }}>
          {cta}
        </div>
      )}

      {/* Footer — minimal, light */}
      <Footer brand={brand} W={W} H={H} bgColor="transparent" textColor="#999" iconColor="#bbb" heightRatio={0.055} variant="compact" />
    </div>
  );
}
