/* eslint-disable @next/next/no-img-element */
import { RenderPosterInput } from "@/lib/types/rendering";
import { px, dynamicFontSize, hexToRgba, truncate } from "../components/shared";
import { Logo } from "../components/Logo";
import { CTAButton } from "../components/CTAButton";
import { Footer } from "../components/Footer";

/**
 * Visual Storytelling Template
 * 
 * Large emotional hero image takes 70%+ of the top canvas.
 * Clean, minimal white card at the bottom containing narrative text.
 * No feature block, just a flowing story/statement.
 */
export default function VisualStorytellingTemplate(input: RenderPosterInput) {
  const { width: W, height: H, designSpec: spec, brand, backgroundImageUrl, logoUrl } = input;

  const headline = spec.content.headline || "";
  const subheadline = spec.content.subheadline || spec.content.body || "";
  const cta = spec.content.cta;

  const primaryColor = brand.primaryColor || "#1a1a2e";
  const accentColor = brand.accentColor || "#e94560";

  const sidePad = px(W, 0.08);

  const fontHeadline = dynamicFontSize(px(W, 0.055), headline, 30, px(W, 0.035));
  const fontSub = px(W, 0.02);

  // Hero image takes most of the height
  const heroH = px(H, 0.75);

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
      {/* Top: Large Hero Image Area */}
      <div style={{
        display: "flex",
        width: W,
        height: heroH,
        position: "relative",
        backgroundColor: "#1a1a1a",
      }}>
        {backgroundImageUrl ? (
          <img src={backgroundImageUrl} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
        ) : (
          <div style={{ display: "flex", flex: 1, backgroundColor: hexToRgba(primaryColor, 0.8) }} />
        )}

        {/* Minimal gradient at the bottom edge to blend slightly into the white card */}
        <div style={{
          display: "flex",
          position: "absolute",
          bottom: 0,
          left: 0,
          width: W,
          height: px(H, 0.1),
          background: "linear-gradient(to bottom, rgba(255,255,255,0) 0%, rgba(255,255,255,1) 100%)",
        }} />

        {/* Logo floating top-center on image */}
        <div style={{
          display: "flex",
          position: "absolute",
          top: px(H, 0.05),
          left: 0,
          width: W,
          justifyContent: "center",
        }}>
          <Logo logoUrl={logoUrl} brand={brand} W={W} H={H} textColor="#ffffff" maxHeightRatio={0.08} />
        </div>
      </div>

      {/* Bottom: The Story Card */}
      <div style={{
        display: "flex",
        flexDirection: "column",
        flex: 1,
        backgroundColor: "#ffffff",
        padding: `0 ${sidePad}px ${px(H, 0.02)}px`,
        position: "relative",
        zIndex: 10,
        justifyContent: "space-between",
      }}>
        
        {/* Narrative Text */}
        <div style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          textAlign: "center",
          marginTop: -px(H, 0.02), // Pull text slightly up
        }}>
          <div style={{
            display: "flex",
            fontSize: fontHeadline,
            fontWeight: 800,
            color: "#111111",
            lineHeight: 1.1,
            letterSpacing: "-0.5px",
            marginBottom: px(H, 0.015),
          }}>
            {headline}
          </div>

          {subheadline && (
            <div style={{
              display: "flex",
              fontSize: fontSub,
              color: "#555555",
              fontWeight: 400,
              lineHeight: 1.6,
              maxWidth: px(W, 0.75),
            }}>
              {truncate(subheadline, 180)}
            </div>
          )}
        </div>

        {/* CTA + Footer Row */}
        <div style={{
          display: "flex",
          flexDirection: "row",
          justifyContent: "space-between",
          alignItems: "flex-end",
        }}>
          {cta && (
            <div style={{ display: "flex" }}>
              <CTAButton text={cta} W={W} H={H} bgColor={accentColor} textColor="#ffffff" heightRatio={0.055} fontSizeRatio={0.018} />
            </div>
          )}
          <div style={{ display: "flex", flex: 1, justifyContent: "flex-end" }}>
            <Footer brand={brand} W={W} H={H} bgColor="transparent" textColor="#888" iconColor="#aaa" heightRatio={0.05} variant="compact" />
          </div>
        </div>
      </div>
    </div>
  );
}
