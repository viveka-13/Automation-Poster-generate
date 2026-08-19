import { px, contrastText } from "./shared";

interface CTAButtonProps {
  text?: string;
  W: number;
  H: number;
  /** Background color of the button. Default is accent color */
  bgColor: string;
  /** Text color. Calculated automatically if not provided */
  textColor?: string;
  /** Width ratio of canvas. Default 0.08 (height) */
  heightRatio?: number;
  /** Alignment of the button container */
  align?: "center" | "left" | "right";
  /** Font size ratio */
  fontSizeRatio?: number;
}

export function CTAButton({
  text,
  W,
  H,
  bgColor,
  textColor,
  heightRatio = 0.08,
  align = "center",
  fontSizeRatio = 0.03,
}: CTAButtonProps) {
  if (!text) return null;

  const fontCta = px(W, fontSizeRatio);
  const color = textColor || contrastText(bgColor);

  return (
    <div
      style={{
        display: "flex",
        width: "100%",
        height: px(H, heightRatio),
        justifyContent: align === "center" ? "center" : align === "left" ? "flex-start" : "flex-end",
        alignItems: "center",
      }}
    >
      <div
        style={{
          display: "flex",
          backgroundColor: bgColor,
          color,
          padding: `${px(H, 0.012)}px ${px(W, 0.08)}px`,
          borderRadius: px(W, 0.008),
          fontSize: fontCta,
          fontWeight: 800,
          textTransform: "uppercase",
          letterSpacing: "0.08em",
        }}
      >
        {text}
      </div>
    </div>
  );
}
