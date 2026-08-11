import { cn } from "@/lib/utils";

interface AvatarProps {
  src?: string | null;
  alt?: string;
  fallback?: string;
  size?: "sm" | "md" | "lg" | "xl";
  className?: string;
}

const sizeStyles = {
  sm: "w-8 h-8 text-xs",
  md: "w-10 h-10 text-sm",
  lg: "w-12 h-12 text-base",
  xl: "w-16 h-16 text-lg",
};

function Avatar({ src, alt = "", fallback, size = "md", className }: AvatarProps) {
  const initials =
    fallback ||
    alt
      .split(" ")
      .map((word) => word[0])
      .join("")
      .toUpperCase()
      .slice(0, 2) ||
    "?";

  if (src) {
    return (
      <div
        className={cn(
          "relative rounded-full overflow-hidden bg-[var(--color-bg-muted)] flex-shrink-0",
          sizeStyles[size],
          className
        )}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={src}
          alt={alt}
          className="w-full h-full object-cover"
        />
      </div>
    );
  }

  return (
    <div
      className={cn(
        "rounded-full bg-gradient-to-br from-[var(--color-primary)] to-[var(--color-secondary)] flex items-center justify-center text-white font-semibold flex-shrink-0",
        sizeStyles[size],
        className
      )}
    >
      {initials}
    </div>
  );
}

export { Avatar };
export type { AvatarProps };
