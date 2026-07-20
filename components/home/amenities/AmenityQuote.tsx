"use client";

import { motion, useReducedMotion } from "framer-motion";
import { AMENITY_QUOTE } from "@/lib/amenities";
import { luxuryEase } from "@/lib/motion";
import { cn } from "@/lib/utils";

type AmenityQuoteProps = {
  className?: string;
};

/**
 * Floating glass quote overlapping the feature image.
 */
export function AmenityQuote({ className }: AmenityQuoteProps) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.aside
      aria-label="Hospitality quote"
      className={cn(
        "absolute -bottom-4 left-4 right-4 z-10 tablet:left-6 tablet:right-auto tablet:max-w-xs laptop:-bottom-6 laptop:left-8",
        className
      )}
      initial={reduceMotion ? false : { opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-8%" }}
      transition={{ duration: 0.7, delay: 0.15, ease: luxuryEase }}
    >
      <div className="rounded-2xl border border-gold/25 bg-white/85 p-5 shadow-floating backdrop-blur-xl hover-glass-reflection">
        <div className="mb-3 h-px w-10 bg-gold" aria-hidden />
        <p className="font-display text-h4 italic text-dark text-balance">
          “{AMENITY_QUOTE}”
        </p>
      </div>
    </motion.aside>
  );
}
