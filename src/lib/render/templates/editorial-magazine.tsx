/* eslint-disable @next/next/no-img-element */
import { RenderPosterInput } from "@/lib/types/rendering";
import { px, dynamicFontSize, hexToRgba, truncate } from "../components/shared";
import { Logo } from "../components/Logo";
import { Footer } from "../components/Footer";

/**
 * Editorial Magazine Template
 * 
 * Magazine-inspired asymmetric layout. Clean white background.
 * Image sits inside an offset frame. Large editorial headline.
 * Typography uses multiple scales.
 */
export default function EditorialMagazineTemplate(input: RenderPosterInput) {
  const { width: W, height: H, designSpec: spec, brand, backgroundImageUrl, logoUrl } = input;

  const headline = spec.content.headline || "";
  const subheadline = spec.content.subheadline || "";
  const body = spec.content.body || "";
  const features = spec.content.features || [];

  const accentColor = brand.accentColor || "#e94560";
  const bgColor = "#FAFAFA";
  const textColor = "#111111";

  const sidePad = px(W, 0.08);

  const baseHeadline = px(W, 0.085);
  const fontHeadline = dynamicFontSize(baseHeadline, headline, 25, px(W, 0.05));
  const fontSub = px(W, 0.024);
  const fontBody = px(W, 0.016);

  // Asymmetric image frame — floats on the right side
  const imgW = px(W, 0.55);
  const imgH = px(H, 0.45);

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
      {/* Accent frame behind image */}
      <div style={{
        display: "flex",
        position: "absolute",
        top: px(H, 0.22),
        right: sidePad - px(W, 0.02),
        width: imgW,
        height: imgH,
        backgroundColor: hexToRgba(accentColor, 0.1),
      }} />

      {/* Floating Image */}
      <div style={{
        display: "flex",
        position: "absolute",
        top: px(H, 0.20),
        right: sidePad,
        width: imgW,
        height: imgH,
        backgroundColor: "#EAEAEA",
        boxShadow: "0 20px 40px rgba(0,0,0,0.08)",
        overflow: "hidden",
      }}>
        {backgroundImageUrl && (
          <img src={backgroundImageUrl} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
        )}
      </div>

      {/* Main Content Flow */}
      <div style={{
        display: "flex",
        flexDirection: "column",
        width: "100%",
        height: "100%",
        padding: `${px(H, 0.06)}px ${sidePad}px`,
        position: "relative",
        zIndex: 10,
      }}>
        
        {/* Top: Logo */}
        <div style={{ display: "flex", marginBottom: px(H, 0.06) }}>
          <Logo logoUrl={logoUrl} brand={brand} W={W} H={H} textColor={textColor} />
        </div>

        {/* Headline — Left aligned, overlapping the image bounding box vertically */}
        <div style={{
          display: "flex",
          width: px(W, 0.75), // Constrain width so it wraps nicely
          fontSize: fontHeadline,
          fontWeight: 800,
          color: textColor,
          lineHeight: 1.05,
          textTransform: "uppercase",
          letterSpacing: "-2px",
          marginBottom: px(H, 0.04),
          flexWrap: "wrap",
        }}>
          {headline}
        </div>

        {/* Two-column text layout below headline */}
        <div style={{
          display: "flex",
          flexDirection: "row",
          width: px(W, 0.40), // Sits on the left side, under headline
          marginTop: px(H, 0.25), // Push down below image conceptually
        }}>
          <div style={{ display: "flex", flexDirection: "column", gap: px(H, 0.02) }}>
            {subheadline && (
              <div style={{
                display: "flex",
                fontSize: fontSub,
                fontWeight: 600,
                color: accentColor,
                lineHeight: 1.3,
              }}>
                {subheadline}
              </div>
            )}
            
            {body && (
              <div style={{
                display: "flex",
                fontSize: fontBody,
                fontWeight: 400,
                color: "#555",
                lineHeight: 1.6,
              }}>
                {body}
              </div>
            )}

            {/* Features as a clean list */}
            {features.length > 0 && (
              <div style={{ display: "flex", flexDirection: "column", gap: px(H, 0.01), marginTop: px(H, 0.02) }}>
                {features.slice(0, 2).map((feat, i) => (
                  <div key={i} style={{ display: "flex", flexDirection: "column" }}>
                    <div style={{ display: "flex", fontSize: px(W, 0.018), fontWeight: 700, color: textColor }}>
                      {truncate(feat.title, 25)}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        <div style={{ display: "flex", flex: 1 }} />

        {/* Footer */}
        <Footer brand={brand} W={W} H={H} bgColor="transparent" textColor="#666" iconColor="#888" heightRatio={0.06} variant="compact" />
      </div>
    </div>
  );
}
