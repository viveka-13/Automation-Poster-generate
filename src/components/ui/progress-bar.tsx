import { cn } from "@/lib/utils";

interface ProgressBarProps {
  value: number; // 0-100
  label?: string;
  message?: string;
  showPercentage?: boolean;
  size?: "sm" | "md" | "lg";
  className?: string;
}

function ProgressBar({
  value,
  label,
  message,
  showPercentage = true,
  size = "md",
  className,
}: ProgressBarProps) {
  const clampedValue = Math.max(0, Math.min(100, value));

  const heightStyles = {
    sm: "h-1.5",
    md: "h-2.5",
    lg: "h-4",
  };

  return (
    <div className={cn("w-full", className)}>
      {(label || showPercentage) && (
        <div className="flex items-center justify-between mb-2">
          {label && (
            <span className="text-sm font-medium text-[var(--color-text)]">
              {label}
            </span>
          )}
          {showPercentage && (
            <span className="text-sm font-medium text-[var(--color-text-secondary)]">
              {Math.round(clampedValue)}%
            </span>
          )}
        </div>
      )}
      <div
        className={cn(
          "w-full rounded-full bg-[var(--color-bg-muted)] overflow-hidden",
          heightStyles[size]
        )}
      >
        <div
          className="h-full rounded-full bg-gradient-to-r from-[var(--color-primary)] to-[var(--color-secondary)] transition-all duration-500 ease-out"
          style={{ width: `${clampedValue}%` }}
        />
      </div>
      {message && (
        <p className="mt-2 text-sm text-[var(--color-text-secondary)] animate-fade-in">
          {message}
        </p>
      )}
    </div>
  );
}

export { ProgressBar };
export type { ProgressBarProps };
