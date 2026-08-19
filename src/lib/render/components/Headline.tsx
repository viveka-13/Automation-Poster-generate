import { truncate } from "./shared";

interface HeadlineProps {
  text: string;
  accentColor: string;
  fontSize: number;
  /** How to split the headline for color highlighting */
  variant?: "split-last" | "all-accent" | "all-primary" | "underline";
  /** Primary text color (for non-accent words) */
  primaryTextColor?: string;
  /** Max characters before truncation */
  maxChars?: number;
  /** Text alignment */
  align?: "left" | "center" | "right";
  /** Uppercase transform */
  uppercase?: boolean;
  /** Line height */
  lineHeight?: number;
}

export function Headline({
  text,
  accentColor,
  fontSize,
  variant = "split-last",
  primaryTextColor = "#ffffff",
  maxChars = 35,
  align = "left",
  uppercase = true,
  lineHeight = 1.1,
}: HeadlineProps) {
  const truncated = truncate(text, maxChars);
  const words = truncated.split(" ");

  const baseStyle = {
    lineHeight,
    textTransform: uppercase ? ("uppercase" as const) : ("none" as const),
    textAlign: align as "left" | "center" | "right",
  };

  if (variant === "all-accent") {
    return (
      <div style={{ display: "flex", fontSize, fontWeight: 900, color: accentColor, ...baseStyle }}>
        {truncated}
      </div>
    );
  }

  if (variant === "all-primary") {
    return (
      <div style={{ display: "flex", fontSize, fontWeight: 900, color: primaryTextColor, ...baseStyle }}>
        {truncated}
      </div>
    );
  }

  if (variant === "underline") {
    return (
      <div style={{ display: "flex", flexDirection: "column", ...baseStyle }}>
        <div style={{ display: "flex", fontSize, fontWeight: 900, color: primaryTextColor }}>
          {truncated}
        </div>
        <div
          style={{
            display: "flex",
            width: fontSize * 2,
            height: Math.max(3, Math.round(fontSize * 0.06)),
            backgroundColor: accentColor,
            marginTop: 8,
            borderRadius: 2,
          }}
        />
      </div>
    );
  }

  // Default: split-last — last 1-2 words in accent color
  if (words.length <= 2) {
    return (
      <div style={{ display: "flex", fontSize, fontWeight: 900, color: accentColor, ...baseStyle }}>
        {truncated}
      </div>
    );
  }

  const highlightCount = words.length > 5 ? 2 : 1;
  const normalText = words.slice(0, words.length - highlightCount).join(" ");
  const accentText = words.slice(words.length - highlightCount).join(" ");

  return (
    <div style={{ display: "flex", flexDirection: "column", ...baseStyle }}>
      <div style={{ display: "flex", fontSize, fontWeight: 900, color: primaryTextColor }}>
        {normalText}
      </div>
      <div style={{ display: "flex", fontSize: fontSize * 1.05, fontWeight: 900, color: accentColor, marginTop: 4 }}>
        {accentText}
      </div>
    </div>
  );
}
