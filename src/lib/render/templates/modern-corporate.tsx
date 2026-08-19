/* eslint-disable @next/next/no-img-element */
import { RenderPosterInput } from "@/lib/types/rendering";
import { px, dynamicFontSize, fitFeatures, hexToRgba, truncate } from "../components/shared";
import { Logo } from "../components/Logo";
import { CTAButton } from "../components/CTAButton";
import { Footer } from "../components/Footer";

/**
 * Modern Corporate Template
 * 
 * Clean, structured grid blocks.
 * Top: Logo and subtle header text.
 * Center: 3x3 or asymmetrical grid of color blocks and image.
 * Bottom: Strict corporate footer.
 */
export default function ModernCorporateTemplate(input: RenderPosterInput) {
  const { width: W, height: H, designSpec: spec, brand, backgroundImageUrl, logoUrl } = input;

  const headline = spec.content.headline || "";
  const body = spec.content.body || spec.content.subheadline || "";
  const cta = spec.content.cta;
  const features = fitFeatures(spec.content.features, 3);

  const primaryColor = brand.primaryColor || "#0f172a";
  const accentColor = brand.accentColor || "#2563eb";

  const sidePad = px(W, 0.08);

  const fontHeadline = dynamicFontSize(px(W, 0.065), headline, 25, px(W, 0.04));
  const fontBody = px(W, 0.018);

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        width: W,
        height: H,
        backgroundColor: "#f8fafc",
        fontFamily: "Inter",
        overflow: "hidden",
      }}
    >
      {/* Header Area */}
      <div style={{
        display: "flex",
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        padding: `${px(H, 0.04)}px ${sidePad}px`,
        backgroundColor: "#ffffff",
        borderBottom: "1px solid #e2e8f0",
      }}>
        <Logo logoUrl={logoUrl} brand={brand} W={W} H={H} textColor="#0f172a" maxHeightRatio={0.08} />
        <div style={{
          display: "flex",
          fontSize: px(W, 0.016),
          color: accentColor,
          fontWeight: 600,
          letterSpacing: "1px",
          textTransform: "uppercase",
        }}>
          Corporate Update
        </div>
      </div>

      {/* Main Grid Area */}
      <div style={{
        display: "flex",
        flexDirection: "column",
        flex: 1,
        padding: `${px(H, 0.04)}px ${sidePad}px`,
        gap: px(H, 0.02),
      }}>
        
        {/* Top Block: Huge Headline + Text */}
        <div style={{
          display: "flex",
          flexDirection: "row",
          backgroundColor: primaryColor,
          borderRadius: px(W, 0.015),
          padding: px(H, 0.05),
          gap: px(W, 0.05),
          boxShadow: "0 10px 25px rgba(0,0,0,0.05)",
        }}>
          <div style={{
            display: "flex",
            flex: 1.5,
            fontSize: fontHeadline,
            fontWeight: 800,
            color: "#ffffff",
            lineHeight: 1.1,
            letterSpacing: "-1px",
          }}>
            {headline}
          </div>
          <div style={{
            display: "flex",
            flex: 1,
            flexDirection: "column",
            justifyContent: "center",
          }}>
            {body && (
              <div style={{
                display: "flex",
                fontSize: fontBody,
                color: "rgba(255,255,255,0.8)",
                lineHeight: 1.5,
              }}>
                {truncate(body, 150)}
              </div>
            )}
            {cta && (
              <div style={{ display: "flex", marginTop: px(H, 0.02) }}>
                <CTAButton text={cta} W={W} H={H} bgColor={accentColor} textColor="#fff" heightRatio={0.055} fontSizeRatio={0.018} align="left" />
              </div>
            )}
          </div>
        </div>

        {/* Bottom Block: Split Image and Features */}
        <div style={{ display: "flex", flexDirection: "row", flex: 1, gap: px(W, 0.02) }}>
          
          {/* Image Block */}
          <div style={{
            display: "flex",
            flex: 1,
            borderRadius: px(W, 0.015),
            overflow: "hidden",
            backgroundColor: "#e2e8f0",
          }}>
            {backgroundImageUrl ? (
              <img src={backgroundImageUrl} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
            ) : (
              <div style={{ display: "flex", flex: 1, backgroundColor: hexToRgba(primaryColor, 0.1) }} />
            )}
          </div>

          {/* Features Block */}
          {features.length > 0 && (
            <div style={{
              display: "flex",
              flex: 1,
              flexDirection: "column",
              backgroundColor: "#ffffff",
              borderRadius: px(W, 0.015),
              padding: px(H, 0.04),
              gap: px(H, 0.02),
              border: "1px solid #e2e8f0",
              justifyContent: "center",
            }}>
              <div style={{
                display: "flex",
                fontSize: px(W, 0.02),
                color: primaryColor,
                fontWeight: 700,
                textTransform: "uppercase",
                marginBottom: px(H, 0.01),
              }}>
                Key Highlights
              </div>
              {features.map((f, i) => (
                <div key={i} style={{ display: "flex", flexDirection: "column", borderLeft: `3px solid ${accentColor}`, paddingLeft: px(W, 0.015) }}>
                  <div style={{ display: "flex", fontSize: px(W, 0.018), fontWeight: 700, color: "#0f172a" }}>
                    {truncate(f.title, 30)}
                  </div>
                  <div style={{ display: "flex", fontSize: px(W, 0.014), color: "#64748b", marginTop: 2 }}>
                    {truncate(f.description, 50)}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Footer */}
      <Footer brand={brand} W={W} H={H} bgColor="#ffffff" textColor="#475569" iconColor={accentColor} heightRatio={0.06} variant="full" />
    </div>
  );
}
