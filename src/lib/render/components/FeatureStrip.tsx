import { px, truncate, FeatureItem } from "./shared";

/** SVG icon paths for feature items */
const FEATURE_ICONS = [
  "M12 8a4 4 0 100 8 4 4 0 000-8zm0 6a2 2 0 110-4 2 2 0 010 4z",
  "M3 3v18h18M7 16l4-4 4 4 4-8",
  "M13 2L3 14h9l-1 8 10-12h-9l1-8z",
  "M12 2L3 7v5c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V7l-9-5z",
  "M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2",
  "M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4",
];

interface FeatureStripProps {
  features: FeatureItem[];
  W: number;
  H: number;
  /** Layout variant */
  layout?: "row" | "grid-2x2" | "list" | "icon-row";
  /** Max features to show */
  maxFeatures?: number;
  /** Background color */
  bgColor?: string;
  /** Title color */
  titleColor?: string;
  /** Description color */
  descColor?: string;
  /** Accent/icon color */
  accentColor?: string;
  /** Height as ratio of canvas. Default 0.20 */
  heightRatio?: number;
  /** Show border dividers between features */
  showDividers?: boolean;
}

export function FeatureStrip({
  features,
  W,
  H,
  layout = "row",
  maxFeatures = 4,
  bgColor = "#0b0f19",
  titleColor = "#ffffff",
  descColor = "rgba(255,255,255,0.55)",
  accentColor = "#e94560",
  heightRatio = 0.20,
  showDividers = true,
}: FeatureStripProps) {
  const items = features.slice(0, maxFeatures);
  if (items.length === 0) return null;

  const stripH = px(H, heightRatio);
  const sidePad = px(W, 0.06);
  const iconSize = px(W, 0.045);
  const fontTitle = px(W, 0.022);
  const fontDesc = px(W, 0.016);

  if (layout === "list") {
    return (
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          width: "100%",
          backgroundColor: bgColor,
          padding: `${px(H, 0.02)}px ${sidePad}px`,
          gap: px(H, 0.015),
        }}
      >
        {items.map((f, i) => (
          <div key={i} style={{ display: "flex", flexDirection: "row", alignItems: "center", gap: px(W, 0.02) }}>
            <svg width={iconSize * 0.7} height={iconSize * 0.7} viewBox="0 0 24 24" fill="none" stroke={accentColor} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d={FEATURE_ICONS[i % FEATURE_ICONS.length]} />
            </svg>
            <div style={{ display: "flex", flexDirection: "column" }}>
              <div style={{ display: "flex", fontSize: fontTitle, fontWeight: 700, color: titleColor, lineHeight: 1.2 }}>
                {truncate(f.title, 25)}
              </div>
              <div style={{ display: "flex", fontSize: fontDesc, fontWeight: 400, color: descColor, lineHeight: 1.3 }}>
                {truncate(f.description, 50)}
              </div>
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (layout === "grid-2x2") {
    return (
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          width: "100%",
          backgroundColor: bgColor,
          padding: `${px(H, 0.02)}px ${sidePad}px`,
          gap: px(H, 0.015),
        }}
      >
        {/* Row 1 */}
        <div style={{ display: "flex", flexDirection: "row", gap: px(W, 0.03), width: "100%" }}>
          {items.slice(0, 2).map((f, i) => (
            <div key={i} style={{ display: "flex", flexDirection: "column", flex: 1, gap: 4 }}>
              <svg width={iconSize * 0.7} height={iconSize * 0.7} viewBox="0 0 24 24" fill="none" stroke={accentColor} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d={FEATURE_ICONS[i % FEATURE_ICONS.length]} />
              </svg>
              <div style={{ display: "flex", fontSize: fontTitle, fontWeight: 700, color: titleColor }}>{truncate(f.title, 25)}</div>
              <div style={{ display: "flex", fontSize: fontDesc, color: descColor }}>{truncate(f.description, 45)}</div>
            </div>
          ))}
        </div>
        {/* Row 2 */}
        {items.length > 2 && (
          <div style={{ display: "flex", flexDirection: "row", gap: px(W, 0.03), width: "100%" }}>
            {items.slice(2, 4).map((f, i) => (
              <div key={i + 2} style={{ display: "flex", flexDirection: "column", flex: 1, gap: 4 }}>
                <svg width={iconSize * 0.7} height={iconSize * 0.7} viewBox="0 0 24 24" fill="none" stroke={accentColor} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d={FEATURE_ICONS[(i + 2) % FEATURE_ICONS.length]} />
                </svg>
                <div style={{ display: "flex", fontSize: fontTitle, fontWeight: 700, color: titleColor }}>{truncate(f.title, 25)}</div>
                <div style={{ display: "flex", fontSize: fontDesc, color: descColor }}>{truncate(f.description, 45)}</div>
              </div>
            ))}
          </div>
        )}
      </div>
    );
  }

  if (layout === "icon-row") {
    return (
      <div
        style={{
          display: "flex",
          flexDirection: "row",
          width: "100%",
          backgroundColor: bgColor,
          padding: `${px(H, 0.02)}px ${sidePad}px`,
          alignItems: "flex-start",
          justifyContent: "space-between",
        }}
      >
        {items.map((f, i) => (
          <div key={i} style={{ display: "flex", flexDirection: "column", alignItems: "center", flex: 1, gap: 6 }}>
            <svg width={iconSize} height={iconSize} viewBox="0 0 24 24" fill="none" stroke={accentColor} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d={FEATURE_ICONS[i % FEATURE_ICONS.length]} />
            </svg>
            <div style={{ display: "flex", fontSize: fontTitle, fontWeight: 700, color: titleColor, textAlign: "center" }}>
              {truncate(f.title, 20)}
            </div>
          </div>
        ))}
      </div>
    );
  }

  // Default: row layout with dividers
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "row",
        width: "100%",
        height: stripH,
        flexShrink: 0,
        backgroundColor: bgColor,
        padding: `${px(H, 0.02)}px ${sidePad}px`,
        alignItems: "center",
        borderTop: "1px solid rgba(255,255,255,0.06)",
      }}
    >
      {items.map((f, i) => (
        <div
          key={i}
          style={{
            display: "flex",
            flexDirection: "column",
            flex: 1,
            alignItems: "center",
            padding: `0 ${px(W, 0.015)}px`,
            borderRight: showDividers && i < items.length - 1 ? "1px solid rgba(255,255,255,0.12)" : "none",
          }}
        >
          <svg width={iconSize} height={iconSize} viewBox="0 0 24 24" fill="none" stroke={accentColor} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ marginBottom: 8 }}>
            <path d={FEATURE_ICONS[i % FEATURE_ICONS.length]} />
          </svg>
          <div style={{ display: "flex", fontSize: fontTitle, fontWeight: 700, color: titleColor, textAlign: "center", lineHeight: 1.2, marginBottom: 4 }}>
            {truncate(f.title, 25)}
          </div>
          <div style={{ display: "flex", fontSize: fontDesc, fontWeight: 400, color: descColor, textAlign: "center", lineHeight: 1.3 }}>
            {truncate(f.description, 50)}
          </div>
        </div>
      ))}
    </div>
  );
}
