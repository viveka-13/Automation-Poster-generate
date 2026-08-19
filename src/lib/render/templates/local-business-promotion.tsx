/* eslint-disable @next/next/no-img-element */
import { RenderPosterInput } from "@/lib/types/rendering";
import { px, dynamicFontSize, fitFeatures, hexToRgba, truncate } from "../components/shared";
import { Logo } from "../components/Logo";
import { CTAButton } from "../components/CTAButton";
import { Footer } from "../components/Footer";

/**
 * Local Business Promotion Template
 * 
 * Friendly, accessible layout.
 * Top: Business Header with Logo and Headline.
 * Middle: Large inviting service/product photo with rounded corners.
 * Bottom: Feature bullets, clear CTA, and full contact footer.
 */
export default function LocalBusinessPromotionTemplate(input: RenderPosterInput) {
  const { width: W, height: H, designSpec: spec, brand, backgroundImageUrl, logoUrl } = input;

  const headline = spec.content.headline || "";
  const subheadline = spec.content.subheadline || spec.content.body || "";
  const offer = spec.content.offer;
  const cta = spec.content.cta;
  const features = fitFeatures(spec.content.features, 4);

  const primaryColor = brand.primaryColor || "#ffffff";
  const accentColor = brand.accentColor || "#10b981"; // Friendly green default
  const textColor = "#1f2937"; // Dark slate

  const sidePad = px(W, 0.08);

  const fontHeadline = dynamicFontSize(px(W, 0.065), headline, 25, px(W, 0.04));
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
      }}
    >
      {/* Top Header */}
      <div style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        textAlign: "center",
        padding: `${px(H, 0.05)}px ${sidePad}px ${px(H, 0.03)}px`,
      }}>
        <Logo logoUrl={logoUrl} brand={brand} W={W} H={H} textColor={textColor} maxHeightRatio={0.08} />
        
        <div style={{
          display: "flex",
          marginTop: px(H, 0.03),
          fontSize: fontHeadline,
          fontWeight: 800,
          color: textColor,
          lineHeight: 1.1,
          letterSpacing: "-0.5px",
        }}>
          {headline}
        </div>

        {subheadline && (
          <div style={{
            display: "flex",
            marginTop: px(H, 0.015),
            fontSize: fontSub,
            color: "#4b5563",
            fontWeight: 500,
            maxWidth: px(W, 0.8),
          }}>
            {subheadline}
          </div>
        )}
      </div>

      {/* Middle: Friendly Service Photo */}
      <div style={{
        display: "flex",
        width: W - (sidePad * 2),
        height: px(H, 0.35),
        margin: `0 ${sidePad}px`,
        position: "relative",
        borderRadius: px(W, 0.03),
        overflow: "hidden",
        backgroundColor: "#f3f4f6",
        boxShadow: "0 10px 20px rgba(0,0,0,0.05)",
      }}>
        {backgroundImageUrl ? (
          <img src={backgroundImageUrl} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
        ) : (
          <div style={{ display: "flex", flex: 1, backgroundColor: hexToRgba(accentColor, 0.1) }} />
        )}

        {/* Floating Offer Badge if available */}
        {offer && (
          <div style={{
            display: "flex",
            position: "absolute",
            top: px(H, 0.02),
            right: px(W, 0.03),
            backgroundColor: accentColor,
            color: "#ffffff",
            padding: `${px(H, 0.01)}px ${px(W, 0.03)}px`,
            borderRadius: px(W, 0.01),
            fontSize: px(W, 0.02),
            fontWeight: 800,
            textTransform: "uppercase",
            boxShadow: "0 4px 10px rgba(0,0,0,0.2)",
            transform: "rotate(3deg)",
          }}>
            {offer}
          </div>
        )}
      </div>

      {/* Bottom: Features & Call to Action */}
      <div style={{
        display: "flex",
        flexDirection: "column",
        flex: 1,
        padding: `${px(H, 0.04)}px ${sidePad}px ${px(H, 0.02)}px`,
        justifyContent: "space-between",
      }}>
        
        {/* Bullet Features */}
        {features.length > 0 && (
          <div style={{
            display: "flex",
            flexDirection: "column",
            gap: px(H, 0.015),
          }}>
            {features.map((f, i) => (
              <div key={i} style={{ display: "flex", alignItems: "flex-start", gap: px(W, 0.02) }}>
                <div style={{
                  display: "flex",
                  width: px(W, 0.03),
                  height: px(W, 0.03),
                  borderRadius: "50%",
                  backgroundColor: hexToRgba(accentColor, 0.2),
                  color: accentColor,
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                  marginTop: 2,
                }}>
                  <svg width="60%" height="60%" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                    <path d="M20 6L9 17l-5-5" />
                  </svg>
                </div>
                <div style={{ display: "flex", flexDirection: "column" }}>
                  <span style={{ fontSize: px(W, 0.02), fontWeight: 700, color: textColor }}>
                    {truncate(f.title, 30)}
                  </span>
                  <span style={{ fontSize: px(W, 0.016), color: "#6b7280" }}>
                    {truncate(f.description, 45)}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* CTA */}
        {cta && (
          <div style={{ display: "flex", marginTop: px(H, 0.02) }}>
            <CTAButton text={cta} W={W} H={H} bgColor={accentColor} textColor="#ffffff" heightRatio={0.065} fontSizeRatio={0.024} />
          </div>
        )}
      </div>

      {/* Full Contact Footer (Crucial for local biz) */}
      <div style={{ display: "flex", backgroundColor: "#f9fafb", borderTop: "1px solid #e5e7eb" }}>
        <Footer brand={brand} W={W} H={H} bgColor="transparent" textColor="#374151" iconColor={accentColor} heightRatio={0.08} variant="full" />
      </div>
    </div>
  );
}
