/* eslint-disable @next/next/no-img-element */
import { px, BrandInfo } from "./shared";

interface LogoProps {
  logoUrl?: string;
  brand: BrandInfo;
  W: number;
  H: number;
  /** Max height as ratio of canvas height. Default 0.06 */
  maxHeightRatio?: number;
  /** Max width as ratio of canvas width. Default 0.24 */
  maxWidthRatio?: number;
  /** Color for fallback text logo */
  textColor?: string;
}

export function Logo({
  logoUrl,
  brand,
  W,
  H,
  maxHeightRatio = 0.08,
  maxWidthRatio = 0.35,
  textColor = "#ffffff",
}: LogoProps) {
  if (logoUrl) {
    return (
      <img
        src={logoUrl}
        alt="Logo"
        style={{
          objectFit: "contain",
          maxHeight: px(H, maxHeightRatio),
          maxWidth: px(W, maxWidthRatio),
        }}
      />
    );
  }

  return (
    <div
      style={{
        display: "flex",
        fontSize: px(W, 0.028),
        fontWeight: 800,
        color: textColor,
        textTransform: "uppercase",
        letterSpacing: "0.1em",
      }}
    >
      {brand.name}
    </div>
  );
}
