"use client";

import { CTA_LABEL } from "@/lib/constants";
import { cn } from "@/lib/utils";

type ReserveButtonProps = {
  onClick?: () => void;
  className?: string;
  onDark?: boolean;
  size?: "sm" | "md" | "lg";
  fullWidth?: boolean;
};

const sizeClasses = {
  sm: "h-10 px-5 text-[0.68rem]",
  md: "h-11 px-6 text-[0.72rem]",
  lg: "h-13 px-8 text-[0.8rem] min-h-12",
} as const;

/**
 * Primary nav CTA — gold outline + glass. Never WhatsApp-styled.
 * Opens reservation modal placeholder (wired by parent).
 */
export function ReserveButton({
  onClick,
  className,
  onDark = false,
  size = "sm",
  fullWidth = false,
}: ReserveButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-haspopup="dialog"
      aria-label={CTA_LABEL}
      className={cn(
        "group relative inline-flex items-center justify-center overflow-hidden",
        "rounded-2xl border font-sans font-semibold uppercase tracking-[0.1em]",
        "backdrop-blur-md transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]",
        "hover:-translate-y-px active:scale-[0.985]",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2",
        "hover-gold-shine",
        onDark
          ? "border-gold/55 bg-white/5 text-white hover:border-gold hover:bg-gold/15 focus-visible:ring-offset-transparent"
          : "border-gold/50 bg-[var(--glass-bg)] text-dark hover:border-gold hover:bg-gold/10 focus-visible:ring-offset-background",
        sizeClasses[size],
        fullWidth && "w-full",
        className
      )}
    >
      <span className="relative z-10">{CTA_LABEL}</span>
    </button>
  );
}
