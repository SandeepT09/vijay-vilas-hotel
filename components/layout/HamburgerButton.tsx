"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

type HamburgerButtonProps = {
  open: boolean;
  onToggle: () => void;
  onDark?: boolean;
  className?: string;
  controlsId?: string;
};

/**
 * Animated hamburger ↔ close morph for the fullscreen mobile menu.
 */
export function HamburgerButton({
  open,
  onToggle,
  onDark = false,
  className,
  controlsId = "mobile-menu",
}: HamburgerButtonProps) {
  const line = onDark ? "bg-white" : "bg-dark";

  return (
    <button
      type="button"
      aria-expanded={open}
      aria-controls={controlsId}
      aria-label={open ? "Close menu" : "Open menu"}
      onClick={onToggle}
      className={cn(
        "relative z-[60] inline-flex size-11 items-center justify-center rounded-2xl",
        "border transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2",
        onDark
          ? "border-white/20 bg-white/5 backdrop-blur-md focus-visible:ring-offset-transparent"
          : "border-border bg-[var(--glass-bg)] backdrop-blur-md focus-visible:ring-offset-background",
        className
      )}
    >
      <span className="relative block size-5" aria-hidden>
        <motion.span
          className={cn("absolute left-0 top-[4px] h-px w-5 rounded-full", line)}
          animate={open ? { rotate: 45, y: 6 } : { rotate: 0, y: 0 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        />
        <motion.span
          className={cn("absolute left-0 top-[9px] h-px w-5 rounded-full", line)}
          animate={open ? { opacity: 0, scaleX: 0 } : { opacity: 1, scaleX: 1 }}
          transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
        />
        <motion.span
          className={cn(
            "absolute left-0 top-[14px] h-px w-5 rounded-full",
            line
          )}
          animate={open ? { rotate: -45, y: -6 } : { rotate: 0, y: 0 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        />
      </span>
    </button>
  );
}
