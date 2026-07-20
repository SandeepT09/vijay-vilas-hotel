"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { SITE_NAME } from "@/lib/constants";
import { cn } from "@/lib/utils";

type LogoProps = {
  className?: string;
  /** Light text for transparent nav over dark hero */
  onDark?: boolean;
  /** Compact scale when navbar is scrolled / shrunk */
  compact?: boolean;
  onNavigate?: () => void;
};

/**
 * Premium text logo placeholder — replaced by SVG in a later phase.
 */
export function Logo({
  className,
  onDark = false,
  compact = false,
  onNavigate,
}: LogoProps) {
  const reduceMotion = useReducedMotion();

  return (
    <Link
      href="/"
      onClick={onNavigate}
      aria-label={`${SITE_NAME} — Home`}
      className={cn(
        "group relative z-10 flex shrink-0 items-center gap-3 outline-none",
        "focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-transparent",
        className
      )}
    >
      <motion.div
        className="flex flex-col"
        animate={{ scale: compact ? 0.92 : 1 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        whileHover={
          reduceMotion
            ? undefined
            : { rotate: -1.5, transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] } }
        }
      >
        <span
          className={cn(
            "font-display text-lg font-medium tracking-tight transition-colors duration-300 tablet:text-xl",
            onDark
              ? "text-white group-hover:text-gold"
              : "text-dark group-hover:text-gold-accent"
          )}
        >
          Vijay Vilas
        </span>
        <span
          className={cn(
            "hidden font-sans text-[0.58rem] font-semibold uppercase tracking-[0.32em] transition-colors duration-300 tablet:block",
            onDark ? "text-white/55" : "text-muted-foreground"
          )}
        >
          Luxury Hotel
        </span>
      </motion.div>

      {/* Decorative gold divider */}
      <span
        aria-hidden
        className={cn(
          "hidden h-8 w-px origin-center transition-all duration-300 laptop:block",
          onDark ? "bg-gold/50" : "bg-gold/60",
          compact && "h-6 opacity-80"
        )}
      />
      <span
        aria-hidden
        className={cn(
          "hidden font-sans text-[0.55rem] font-semibold uppercase tracking-[0.28em] transition-colors duration-300 desktop:block",
          onDark ? "text-gold/80" : "text-gold-accent"
        )}
      >
        Kannauj
      </span>
    </Link>
  );
}
