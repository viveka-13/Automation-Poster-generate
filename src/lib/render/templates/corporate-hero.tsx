/* eslint-disable @next/next/no-img-element */
import { RenderPosterInput } from "@/lib/types/rendering";
import { px, dynamicFontSize, fitFeatures, hexToRgba, truncate } from "../components/shared";
import { Logo } from "../components/Logo";
import { FeatureStrip } from "../components/FeatureStrip";
import { CTAButton } from "../components/CTAButton";
import { Footer } from "../components/Footer";

/**
 * Corporate Hero Template
 * 
 * Professional B2B/corporate layout. 
 * Top 70% is a split layout: text on left, hero image on right.
 * Bottom 30% contains a feature strip, CTA, and footer.
 */
export default function CorporateHeroTemplate(input: RenderPosterInput) {
  const { width: W, height: H, designSpec: spec, brand, backgroundImageUrl, logoUrl } = input;

  const headline = spec.content.headline || "";
  const subheadline = spec.content.subheadline || spec.content.body || "";
  const cta = spec.content.cta;
  const features = fitFeatures(spec.content.features, 4, H * 0.2, 50);

  const primaryColor = brand.primaryColor || "#1a1a2e";
  const accentColor = brand.accentColor || "#e94560";
  const bgColor = "#ffffff";
  const textColor = "#111111";

  const topAreaH = px(H, 0.65);
  const sidePad = px(W, 0.08);

  const fontHeadline = dynamicFontSize(px(W, 0.055), headline, 25, px(W, 0.035));
  const fontSub = px(W, 0.02);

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
      }}
    >
      {/* TOP SECTION: Split Layout (Text Left, Image Right) */}
      <div style={{ display: "flex", flexDirection: "row", width: W, height: topAreaH }}>
        
        {/* Left: Text Area */}
        <div style={{
          display: "flex",
          flexDirection: "column",
          width: px(W, 0.5),
          height: "100%",
          padding: `${px(H, 0.06)}px ${px(W, 0.05)}px ${px(H, 0.04)}px ${sidePad}px`,
        }}>
          <div style={{ display: "flex", marginBottom: px(H, 0.06) }}>
            <Logo logoUrl={logoUrl} brand={brand} W={W} H={H} textColor={textColor} />
          </div>

          <div style={{ display: "flex", flexDirection: "column", flex: 1, justifyContent: "center" }}>
            <div style={{ display: "flex", width: px(W, 0.05), height: 4, backgroundColor: accentColor, marginBottom: px(H, 0.02) }} />
            
            <div style={{
              display: "flex",
              flexWrap: "wrap",
              fontSize: fontHeadline,
              fontWeight: 800,
              color: textColor,
              lineHeight: 1.1,
              textTransform: "uppercase",
              marginBottom: px(H, 0.02),
            }}>
              {headline}
            </div>

            {subheadline && (
              <div style={{
                display: "flex",
                fontSize: fontSub,
                color: "#555",
                fontWeight: 400,
                lineHeight: 1.5,
              }}>
                {truncate(subheadline, 120)}
              </div>
            )}

            {/* CTA inside the hero block for B2B */}
            {cta && (
              <div style={{ display: "flex", marginTop: px(H, 0.04) }}>
                <CTAButton text={cta} W={W} H={H} bgColor={accentColor} heightRatio={0.06} fontSizeRatio={0.02} align="left" />
              </div>
            )}
          </div>
        </div>

        {/* Right: Hero Image Area */}
        <div style={{
          display: "flex",
          width: px(W, 0.5),
          height: "100%",
          position: "relative",
          backgroundColor: "#f4f4f4",
          clipPath: "polygon(10% 0, 100% 0, 100% 100%, 0 100%)", // Dynamic angle
        }}>
          {backgroundImageUrl ? (
            <img src={backgroundImageUrl} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
          ) : (
            <div style={{ display: "flex", flex: 1, backgroundColor: hexToRgba(primaryColor, 0.1) }} />
          )}
        </div>
      </div>

      {/* BOTTOM SECTION: Features & Footer */}
      <div style={{ display: "flex", flexDirection: "column", flex: 1, backgroundColor: primaryColor }}>
        {features.length > 0 ? (
          <FeatureStrip 
            features={features} 
            W={W} 
            H={H} 
            layout="row" 
            bgColor={primaryColor}
            accentColor={accentColor}
            heightRatio={0.18} 
          />
        ) : (
          <div style={{ display: "flex", flex: 1 }} />
        )}

        <Footer brand={brand} W={W} H={H} bgColor={primaryColor} textColor="rgba(255,255,255,0.7)" iconColor={accentColor} heightRatio={0.08} variant="compact" />
      </div>
    </div>
  );
}
