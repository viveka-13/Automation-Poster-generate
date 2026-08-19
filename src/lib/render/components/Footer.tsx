import { px, BrandInfo } from "./shared";

interface FooterProps {
  brand: BrandInfo;
  W: number;
  H: number;
  /** Background color. Default white */
  bgColor?: string;
  /** Text color. Default dark */
  textColor?: string;
  /** Icon stroke color */
  iconColor?: string;
  /** Height as ratio of canvas. Default 0.12 */
  heightRatio?: number;
  /** Variant: 'full' shows brand name + contacts, 'compact' shows contacts only */
  variant?: "full" | "compact";
}

export function Footer({
  brand,
  W,
  H,
  bgColor = "#ffffff",
  textColor = "#333333",
  iconColor = "#000000",
  heightRatio = 0.12,
  variant = "full",
}: FooterProps) {
  const footerH = px(H, heightRatio);
  const sidePad = px(W, 0.06);
  const fontBrand = px(W, 0.024);
  const fontContact = px(W, 0.018);
  const iconSz = px(W, 0.022);

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        width: "100%",
        height: footerH,
        flexShrink: 0,
        backgroundColor: bgColor,
        alignItems: "center",
        justifyContent: "center",
        padding: `${px(H, 0.015)}px ${sidePad}px`,
      }}
    >
      {/* Brand Name */}
      {variant === "full" && (
        <div
          style={{
            display: "flex",
            fontSize: fontBrand,
            fontWeight: 800,
            color: textColor === "#333333" ? "#000000" : textColor,
            textTransform: "uppercase",
            letterSpacing: "0.15em",
            marginBottom: px(H, 0.008),
          }}
        >
          {brand.name}
        </div>
      )}

      {/* Contact Row */}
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
            <svg width={iconSz} height={iconSz} viewBox="0 0 24 24" fill="none" stroke={iconColor} strokeWidth="2">
              <circle cx="12" cy="12" r="10" />
              <path d="M2 12h20M12 2a15.3 15.3 0 014 10 15.3 15.3 0 01-4 10 15.3 15.3 0 01-4-10 15.3 15.3 0 014-10z" />
            </svg>
            <span style={{ fontSize: fontContact, color: textColor, fontWeight: 600 }}>
              {brand.website.replace(/^https?:\/\//, "")}
            </span>
          </div>
        )}

        {brand.website && brand.email && (
          <span style={{ color: iconColor === "#000000" ? "#cccccc" : iconColor, fontSize: fontContact, opacity: 0.4 }}>|</span>
        )}

        {brand.email && (
          <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
            <svg width={iconSz} height={iconSz} viewBox="0 0 24 24" fill="none" stroke={iconColor} strokeWidth="2">
              <rect x="2" y="4" width="20" height="16" rx="2" />
              <path d="M22 4l-10 8L2 4" />
            </svg>
            <span style={{ fontSize: fontContact, color: textColor, fontWeight: 600 }}>
              {brand.email}
            </span>
          </div>
        )}

        {brand.email && brand.phone && (
          <span style={{ color: iconColor === "#000000" ? "#cccccc" : iconColor, fontSize: fontContact, opacity: 0.4 }}>|</span>
        )}

        {brand.phone && (
          <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
            <svg width={iconSz} height={iconSz} viewBox="0 0 24 24" fill="none" stroke={iconColor} strokeWidth="2">
              <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z" />
            </svg>
            <span style={{ fontSize: fontContact, color: textColor, fontWeight: 600 }}>
              {brand.phone}
            </span>
          </div>
        )}
      </div>
    </div>
  );
}
