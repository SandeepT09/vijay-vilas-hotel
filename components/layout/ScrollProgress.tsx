"use client";

import { motion } from "framer-motion";
import { useScrollProgress } from "@/hooks/useScrollProgress";

/**
 * Thin gold scroll progress bar fixed to the top edge.
 */
export function ScrollProgress() {
  const progress = useScrollProgress();

  return (
    <div
      role="progressbar"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round(progress * 100)}
      aria-label="Reading progress"
      className="pointer-events-none fixed inset-x-0 top-0 z-[60] h-[2px] bg-transparent"
    >
      <motion.div
        className="h-full origin-left bg-gradient-to-r from-gold-accent via-gold to-gold-accent"
        style={{ scaleX: progress }}
      />
    </div>
  );
}
