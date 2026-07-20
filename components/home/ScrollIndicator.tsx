"use client";

import { motion, useReducedMotion } from "framer-motion";
import { luxuryEase } from "@/lib/motion";
import { cn } from "@/lib/utils";

type ScrollIndicatorProps = {
  className?: string;
  targetId?: string;
};

/**
 * Elegant scroll cue — mouse outline with animated wheel.
 */
export function ScrollIndicator({
  className,
  targetId = "rooms",
}: ScrollIndicatorProps) {
  const reduceMotion = useReducedMotion();

  const onClick = () => {
    const el = document.getElementById(targetId);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
      return;
    }
    window.scrollBy({ top: window.innerHeight * 0.9, behavior: "smooth" });
  };

  return (
    <motion.button
      type="button"
      onClick={onClick}
      aria-label="Scroll to explore more"
      className={cn(
        "group absolute bottom-6 left-1/2 z-20 flex -translate-x-1/2 flex-col items-center gap-2",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-dark",
        "tablet:bottom-8",
        className
      )}
      initial={reduceMotion ? false : { opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 1.4, duration: 0.8, ease: luxuryEase }}
    >
      <span className="font-sans text-[0.6rem] font-semibold uppercase tracking-[0.28em] text-white/45 transition-colors group-hover:text-gold">
        Scroll
      </span>
      <span
        className="relative flex h-10 w-6 items-start justify-center rounded-full border border-white/35 pt-2 transition-colors group-hover:border-gold/50"
        aria-hidden
      >
        <motion.span
          className="block size-1 rounded-full bg-gold"
          animate={
            reduceMotion
              ? undefined
              : { y: [0, 10, 0], opacity: [1, 0.35, 1] }
          }
          transition={{
            duration: 1.6,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      </span>
    </motion.button>
  );
}
