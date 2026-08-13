/* eslint-disable @next/next/no-img-element */
/**
 * MASTER POSTER TEMPLATE — Professional Marketing Poster
 *
 * A single, consistent, premium layout inspired by the RMC reference poster.
 * Every generated poster uses this exact composition:
 *
 * ┌─────────────────────────────────────────┐
 * │ [HERO SPLIT AREA]                       │
 * │  LEFT: Text / Logo   │  RIGHT: Image    │
 * │  on dark backdrop    │  with seamless   │
 * │                      │  blend gradient  │
 * ├─────────────────────────────────────────┤
 * │  FEATURE 1 │ FEATURE 2 │ FEATURE 3 │ 4 │  (dark bg, thin borders)
 * ├─────────────────────────────────────────┘
 * │           [ CTA BUTTON ]               │
 * ├─────────────────────────────────────────┤
 * │  BRAND NAME (centered, black)           │
 * │  🌐 website  │  ✉ email  │  ☎ phone    │  (solid white footer)
 * └─────────────────────────────────────────┘
 *
 * Satori (next/og) rules:
 *  - All layout is flexbox via `style` objects (no className).
 *  - Images must use <img>, not next/image.
 *  - Every visible node MUST have `display: "flex"`.
 */

import { RenderPosterInput } from "@/lib/types/rendering";

// ─── Proportional Sizing System ────────────────────────
function px(base: number, ratio: number): number {
  return Math.round(base * ratio);
}

// ─── Color Utilities ───────────────────────────────────
function contrastText(bg: string): string {
  const c = bg.replace("#", "");
  const num = parseInt(
    c.length === 3
      ? c.split("").map((ch) => ch + ch).join("")
      : c,
    16
  );
  const r = (num >> 16) & 0xff;
  const g = (num >> 8) & 0xff;
  const b = num & 0xff;
  const lum = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  return lum > 0.5 ? "#111111" : "#ffffff";
}

function hexToRgba(hex: string, alpha: number): string {
  const c = hex.replace("#", "");
  const num = parseInt(
    c.length === 3
      ? c.split("").map((ch) => ch + ch).join("")
      : c,
    16
  );
  const r = (num >> 16) & 0xff;
  const g = (num >> 8) & 0xff;
  const b = num & 0xff;
  return `rgba(${r},${g},${b},${alpha})`;
}

// ─── Text Truncation ───────────────────────────────────
function truncate(text: string | undefined, maxLen: number): string {
  if (!text) return "";
  if (text.length <= maxLen) return text;
  return text.substring(0, maxLen - 1).trimEnd() + "…";
}

// ─── Dynamic Headline Renderer ──────────────────────────
// Splits the headline to highlight the last 1-2 words in the brand accent color
function renderHeadline(text: string, accentColor: string, fontSize: number) {
  const words = text.split(" ");
  if (words.length <= 2) {
    return (
      <div style={{ display: "flex", fontSize, fontWeight: 900, color: accentColor, lineHeight: 1.1, textTransform: "uppercase" }}>
        {text}
      </div>
    );
  }

  const highlightCount = words.length > 5 ? 2 : 1;
  const normalText = words.slice(0, words.length - highlightCount).join(" ");
  const accentText = words.slice(words.length - highlightCount).join(" ");

  return (
    <div style={{ display: "flex", flexDirection: "column", lineHeight: 1.1, textTransform: "uppercase" }}>
      <div style={{ display: "flex", fontSize, fontWeight: 900, color: "#ffffff" }}>
        {normalText}
      </div>
      <div style={{ display: "flex", fontSize: fontSize * 1.05, fontWeight: 900, color: accentColor, marginTop: 4 }}>
        {accentText}
      </div>
    </div>
  );
}

// ─── Simple Feature Icons (inline SVG paths) ──────────
const FEATURE_ICONS = [
  // Settings/gear icon
  "M12 8a4 4 0 100 8 4 4 0 000-8zm0 6a2 2 0 110-4 2 2 0 010 4zm9.71-3.29l-1.42-1.42A8.96 8.96 0 0021 12h2a1 1 0 000-2h-2a8.96 8.96 0 00-.59-2.71l1.42-1.42a1 1 0 00-1.42-1.42L19.29 5.87A8.96 8.96 0 0014 3V1a1 1 0 00-2 0v2a8.96 8.96 0 00-2.71.59L7.87 2.17a1 1 0 00-1.42 1.42L7.87 5.01A8.96 8.96 0 005 9.29V12H3a1 1 0 000 2h2v.71A8.96 8.96 0 007.87 19l-1.42 1.42a1 1 0 001.42 1.42l1.42-1.42A8.96 8.96 0 0012 21v2a1 1 0 002 0v-2a8.96 8.96 0 005.29-2.59l1.42 1.42a1 1 0 001.42-1.42L20.71 17A8.96 8.96 0 0021 12z",
  // Chart/insights icon
  "M3 3v18h18M7 16l4-4 4 4 4-8",
  // Lightning/automate icon
  "M13 2L3 14h9l-1 8 10-12h-9l1-8z",
  // Shield/secure icon
  "M12 2L3 7v5c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V7l-9-5zm0 10.99h7c-.53 4.12-3.28 7.79-7 8.94V12H5V7.3l7-3.89v9.58z",
];

// ─── MASTER TEMPLATE ───────────────────────────────────

function MasterPosterTemplate(input: RenderPosterInput) {
  const W = input.width;
  const H = input.height;
  const spec = input.designSpec;
  const brand = input.brand;

  // ─── Proportional Grid Spacing ────────────────────
  const heroH = px(H, 0.60);         // 60% of vertical canvas for hero
  const featureStripH = px(H, 0.20);   // 20% for features
  const ctaH = px(H, 0.08);          // 8% for CTA button area
  const footerH = px(H, 0.12);       // 12% for the clean white footer
  
  const sidePad = px(W, 0.06);        // 6% horizontal padding

  // ─── Typography Proportions ───────────────────────
  const fontHeadline = px(W, 0.08);         // Headline size
  const fontSubheadline = px(W, 0.024);     // Subheadline size
  const fontDesc = px(W, 0.02);             // Description size
  const fontFeatureTitle = px(W, 0.022);    // Feature title
  const fontFeatureDesc = px(W, 0.016);     // Feature description
  const fontCta = px(W, 0.03);              // CTA button text
  const fontFooterBrandName = px(W, 0.024); // Brand name in footer
  const fontFooterText = px(W, 0.018);      // Footer contact text
  const iconSize = px(W, 0.05);             // Feature icon size

  // ─── Content Truncations & Fallbacks ──────────────
  const headline = truncate(spec.content.headline, 35);
  const subheadline = truncate(spec.content.subheadline, 70);
  const body = truncate(spec.content.body || (spec.content as any).description, 160);
  const cta = truncate(spec.content.cta, 25);
  const features = (spec.content.features || []).slice(0, 4);

  const accentColor = brand.accentColor || "#e94560";
  const accentText = contrastText(accentColor);
  
  // Decide hero background: use primary color if it's dark, otherwise fallback to premium dark slate `#0b0f19`
  const primaryDark = contrastText(brand.primaryColor || "#1a1a2e") === "#ffffff" 
    ? brand.primaryColor 
    : "#0b0f19";

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        width: W,
        height: H,
        backgroundColor: primaryDark,
        fontFamily: "Inter",
        overflow: "hidden",
      }}
    >
      {/* ═══════════════════════════════════════════════════
          SECTION 1: HERO AREA — Split columns + blend gradient
          ═══════════════════════════════════════════════════ */}
      <div
        style={{
          display: "flex",
          flexDirection: "row",
          width: W,
          height: heroH,
          backgroundColor: primaryDark,
          overflow: "hidden",
        }}
      >
        {/* LEFT COLUMN: Text Content & Brand Logo */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            width: px(W, 0.48),
            height: "100%",
            padding: `${px(H, 0.04)}px 0 ${px(H, 0.02)}px ${sidePad}px`,
            justifyContent: "flex-start",
            zIndex: 10,
          }}
        >
          {/* Transparent Logo */}
          {input.logoUrl ? (
            <img
              src={input.logoUrl}
              alt="Logo"
              style={{
                objectFit: "contain",
                maxHeight: px(H, 0.06),
                maxWidth: px(W, 0.24),
                marginBottom: px(H, 0.04),
              }}
            />
          ) : (
            <div
              style={{
                display: "flex",
                fontSize: px(W, 0.028),
                fontWeight: 800,
                color: "#ffffff",
                textTransform: "uppercase",
                letterSpacing: "0.1em",
                marginBottom: px(H, 0.04),
              }}
            >
              {brand.name}
            </div>
          )}

          {/* Headline - Split layout */}
          {renderHeadline(headline, accentColor, fontHeadline)}

          {/* Subheadline */}
          {subheadline && (
            <div
              style={{
                display: "flex",
                fontSize: fontSubheadline,
                fontWeight: 600,
                color: "rgba(255, 255, 255, 0.9)",
                marginTop: px(H, 0.015),
                lineHeight: 1.3,
              }}
            >
              {subheadline}
            </div>
          )}

          {/* Horizontal Accent Line */}
          <div
            style={{
              display: "flex",
              width: px(W, 0.08),
              height: 4,
              backgroundColor: accentColor,
              marginTop: px(H, 0.02),
              marginBottom: px(H, 0.02),
              borderRadius: 2,
            }}
          />

          {/* Short Description */}
          {body && (
            <div
              style={{
                display: "flex",
                fontSize: fontDesc,
                fontWeight: 400,
                color: "rgba(255, 255, 255, 0.65)",
                lineHeight: 1.5,
              }}
            >
              {body}
            </div>
          )}
        </div>

        {/* RIGHT COLUMN: Hero image + seamless left blending gradient */}
        <div
          style={{
            display: "flex",
            position: "relative",
            width: px(W, 0.52),
            height: "100%",
            backgroundColor: primaryDark,
          }}
        >
          {input.backgroundImageUrl ? (
            <img
              src={input.backgroundImageUrl}
              alt="Hero graphic"
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
              }}
            />
          ) : (
            <div
              style={{
                display: "flex",
                width: "100%",
                height: "100%",
                background: `linear-gradient(135deg, ${primaryDark}, ${accentColor})`,
              }}
            />
          )}

          {/* Left-to-right dark gradient overlay to blend image into backdrop */}
          <div
            style={{
              display: "flex",
              position: "absolute",
              top: 0,
              left: 0,
              width: "100%",
              height: "100%",
              background: `linear-gradient(to right, ${primaryDark} 0%, rgba(0,0,0,0) 40%)`,
            }}
          />
        </div>
      </div>

      {/* ═══════════════════════════════════════════════════
          SECTION 2: FEATURES STRIP — Dark bg with vertical divider lines
          ═══════════════════════════════════════════════════ */}
      <div
        style={{
          display: "flex",
          flexDirection: "row",
          width: "100%",
          height: featureStripH,
          backgroundColor: primaryDark,
          padding: `${px(H, 0.02)}px ${sidePad}px`,
          alignItems: "center",
          borderTop: "1px solid rgba(255,255,255,0.06)",
        }}
      >
        {features.length > 0 ? (
          features.map((f, i) => (
            <div
              key={i}
              style={{
                display: "flex",
                flexDirection: "column",
                flex: 1,
                alignItems: "center",
                padding: `0 ${px(W, 0.015)}px`,
                borderRight:
                  i < features.length - 1
                    ? `1px solid rgba(255,255,255,0.12)`
                    : "none",
              }}
            >
              {/* Feature SVG Icon */}
              <svg
                width={iconSize}
                height={iconSize}
                viewBox="0 0 24 24"
                fill="none"
                stroke={accentColor}
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                style={{ marginBottom: 8 }}
              >
                <path d={FEATURE_ICONS[i % FEATURE_ICONS.length]} />
              </svg>
              {/* Feature Title */}
              <div
                style={{
                  display: "flex",
                  fontSize: fontFeatureTitle,
                  fontWeight: 700,
                  color: "#ffffff",
                  textAlign: "center",
                  lineHeight: 1.2,
                  marginBottom: 4,
                }}
              >
                {truncate(f.title, 25)}
              </div>
              {/* Feature Description */}
              <div
                style={{
                  display: "flex",
                  fontSize: fontFeatureDesc,
                  fontWeight: 400,
                  color: "rgba(255, 255, 255, 0.55)",
                  textAlign: "center",
                  lineHeight: 1.3,
                }}
              >
                {truncate(f.description, 50)}
              </div>
            </div>
          ))
        ) : (
          <div
            style={{
              display: "flex",
              flex: 1,
              justifyContent: "center",
              color: "rgba(255,255,255,0.4)",
              fontSize: fontFeatureTitle,
            }}
          >
            {brand.name}
          </div>
        )}
      </div>

      {/* ═══════════════════════════════════════════════════
          SECTION 3: CTA BUTTON — Centered rounded button
          ═══════════════════════════════════════════════════ */}
      <div
        style={{
          display: "flex",
          width: "100%",
          height: ctaH,
          justifyContent: "center",
          alignItems: "center",
          backgroundColor: primaryDark,
          paddingBottom: px(H, 0.015),
        }}
      >
        {cta && (
          <div
            style={{
              display: "flex",
              backgroundColor: accentColor,
              color: accentText,
              padding: `${px(H, 0.012)}px ${px(W, 0.08)}px`,
              borderRadius: px(W, 0.008),
              fontSize: fontCta,
              fontWeight: 800,
              textTransform: "uppercase",
              letterSpacing: "0.08em",
            }}
          >
            {cta}
          </div>
        )}
      </div>

      {/* ═══════════════════════════════════════════════════
          SECTION 4: FOOTER — Premium solid white footer
          ═══════════════════════════════════════════════════ */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          width: "100%",
          height: footerH,
          backgroundColor: "#ffffff",
          alignItems: "center",
          justifyContent: "center",
          padding: `${px(H, 0.02)}px ${sidePad}px`,
        }}
      >
        {/* Centered Bold uppercase Brand Name */}
        <div
          style={{
            display: "flex",
            fontSize: fontFooterBrandName,
            fontWeight: 800,
            color: "#000000",
            textTransform: "uppercase",
            letterSpacing: "0.15em",
            marginBottom: px(H, 0.01),
          }}
        >
          {brand.name}
        </div>

        {/* Contact links row */}
        <div
          style={{
            display: "flex",
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "center",
            gap: px(W, 0.03),
          }}
        >
          {brand.website && (
            <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
              <svg width={px(W, 0.022)} height={px(W, 0.022)} viewBox="0 0 24 24" fill="none" stroke="#000000" strokeWidth="2">
                <circle cx="12" cy="12" r="10" />
                <path d="M2 12h20M12 2a15.3 15.3 0 014 10 15.3 15.3 0 01-4 10 15.3 15.3 0 01-4-10 15.3 15.3 0 014-10z" />
              </svg>
              <span style={{ fontSize: fontFooterText, color: "#333333", fontWeight: 600 }}>
                {brand.website.replace(/^https?:\/\//, "")}
              </span>
            </div>
          )}

          {brand.website && brand.email && (
            <span style={{ color: "#cccccc", fontSize: fontFooterText }}>|</span>
          )}

          {brand.email && (
            <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
              <svg width={px(W, 0.022)} height={px(W, 0.022)} viewBox="0 0 24 24" fill="none" stroke="#000000" strokeWidth="2">
                <rect x="2" y="4" width="20" height="16" rx="2" />
                <path d="M22 4l-10 8L2 4" />
              </svg>
              <span style={{ fontSize: fontFooterText, color: "#333333", fontWeight: 600 }}>
                {brand.email}
              </span>
            </div>
          )}

          {brand.email && brand.phone && (
            <span style={{ color: "#cccccc", fontSize: fontFooterText }}>|</span>
          )}

          {brand.phone && (
            <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
              <svg width={px(W, 0.022)} height={px(W, 0.022)} viewBox="0 0 24 24" fill="none" stroke="#000000" strokeWidth="2">
                <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z" />
              </svg>
              <span style={{ fontSize: fontFooterText, color: "#333333", fontWeight: 600 }}>
                {brand.phone}
              </span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// ─── Public Export ──────────────────────────────────────
export function selectLayout(_layoutType: string, input: RenderPosterInput) {
  return <MasterPosterTemplate {...input} />;
}
