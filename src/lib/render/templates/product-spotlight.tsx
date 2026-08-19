/* eslint-disable @next/next/no-img-element */
import { RenderPosterInput } from "@/lib/types/rendering";
import { px, hexToRgba, dynamicFontSize, fitFeatures, truncate } from "../components/shared";
import { Logo } from "../components/Logo";
import { Footer } from "../components/Footer";

/**
 * Product Spotlight Template
 * 
 * Product/image takes 65% of the canvas height — clean, NO dark overlay.
 * Below: white/light card area with headline, 2-3 compact features, and CTA.
 * Logo sits on the image area, top-left.
 * 
 * Visual DNA: Apple product pages, Samsung launches, Dyson advertisements.
 */
export default function ProductSpotlightTemplate(input: RenderPosterInput) {
  const { width: W, height: H, designSpec: spec, brand, backgroundImageUrl, logoUrl } = input;

  const headline = spec.content.headline || "";
  const subheadline = spec.content.subheadline || "";
  const cta = spec.content.cta;
  const features = fitFeatures(spec.content.features, 3);

  const primaryColor = brand.primaryColor || "#1a1a2e";
  const accentColor = brand.accentColor || "#e94560";

  const imageAreaH = px(H, 0.58);
  const textAreaH = H - imageAreaH;

  const baseHeadline = px(W, 0.055);
  const fontHeadline = dynamicFontSize(baseHeadline, headline, 30, px(W, 0.035));
  const fontSub = px(W, 0.02);
  const fontFeat = px(W, 0.016);
  const sidePad = px(W, 0.07);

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
      {/* IMAGE AREA — product fills this, NO overlay */}
      <div style={{
        display: "flex",
        width: W,
        height: imageAreaH,
        position: "relative",
        overflow: "hidden",
        backgroundColor: "#F5F5F5",
      }}>
        {backgroundImageUrl ? (
          <img src={backgroundImageUrl} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
        ) : (
          <div style={{
            display: "flex", flex: 1,
            background: `linear-gradient(145deg, ${hexToRgba(primaryColor, 0.05)} 0%, ${hexToRgba(accentColor, 0.08)} 100%)`,
          }} />
        )}

        {/* Logo on image — top left */}
        <div style={{
          display: "flex",
          position: "absolute",
          top: px(H, 0.03),
          left: sidePad,
        }}>
          <Logo logoUrl={logoUrl} brand={brand} W={W} H={H} maxHeightRatio={0.08} textColor="#ffffff" />
        </div>
      </div>

      {/* TEXT CARD AREA — clean white, below image */}
      <div style={{
        display: "flex",
        flexDirection: "column",
        width: W,
        height: textAreaH,
        padding: `${px(H, 0.03)}px ${sidePad}px ${px(H, 0.015)}px`,
        justifyContent: "space-between",
      }}>
        {/* Headline + sub */}
        <div style={{ display: "flex", flexDirection: "column", gap: px(H, 0.008) }}>
          <div style={{
            display: "flex",
            flexWrap: "wrap",
            fontSize: fontHeadline,
            fontWeight: 800,
            color: "#111",
            lineHeight: 1.1,
            textTransform: "uppercase",
          }}>
            {headline}
          </div>
          {subheadline && (
            <div style={{
              display: "flex",
              fontSize: fontSub,
              color: "#666",
              fontWeight: 400,
              lineHeight: 1.4,
            }}>
              {subheadline}
            </div>
          )}
        </div>

        {/* Features — horizontal row, compact */}
        {features.length > 0 && (
          <div style={{
            display: "flex",
            flexDirection: "row",
            gap: px(W, 0.04),
            marginTop: px(H, 0.015),
          }}>
            {features.map((f, i) => (
              <div key={i} style={{
                display: "flex",
                flexDirection: "column",
                flex: 1,
                gap: 2,
              }}>
                <div style={{
                  display: "flex",
                  width: px(W, 0.035),
                  height: 2,
                  backgroundColor: accentColor,
                  marginBottom: 4,
                }} />
                <div style={{ display: "flex", fontSize: fontFeat, fontWeight: 700, color: "#222" }}>
                  {truncate(f.title, 20)}
                </div>
                <div style={{ display: "flex", fontSize: px(W, 0.014), color: "#888", fontWeight: 400 }}>
                  {truncate(f.description, 40)}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* CTA + Footer row */}
        <div style={{
          display: "flex",
          flexDirection: "row",
          justifyContent: "space-between",
          alignItems: "flex-end",
          marginTop: px(H, 0.015),
        }}>
          {cta && (
            <div style={{
              display: "flex",
              backgroundColor: accentColor,
              color: "#ffffff",
              padding: `${px(H, 0.012)}px ${px(W, 0.06)}px`,
              borderRadius: px(W, 0.005),
              fontSize: px(W, 0.022),
              fontWeight: 700,
              textTransform: "uppercase",
              letterSpacing: "0.08em",
            }}>
              {cta}
            </div>
          )}
          <div style={{ display: "flex", flex: 1 }}>
            <Footer brand={brand} W={W} H={H} bgColor="transparent" textColor="#aaa" iconColor="#bbb" heightRatio={0.04} variant="compact" />
          </div>
        </div>
      </div>
    </div>
  );
}
