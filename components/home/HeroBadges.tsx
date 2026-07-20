"use client";

import { motion, useReducedMotion } from "framer-motion";
import { HERO_TRUST_BADGES } from "@/lib/hero";
import { luxuryEase } from "@/lib/motion";
import { cn } from "@/lib/utils";

type HeroBadgesProps = {
  className?: string;
};

/**
 * Floating premium trust badges — restrained, not flashy.
 */
export function HeroBadges({ className }: HeroBadgesProps) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.ul
      className={cn(
        "mt-10 flex flex-wrap gap-2 tablet:gap-2.5",
        className
      )}
      role="list"
      aria-label="Hotel distinctions"
      initial="hidden"
      animate="visible"
      variants={{
        hidden: {},
        visible: {
          transition: { staggerChildren: 0.08, delayChildren: 1.05 },
        },
      }}
    >
      {HERO_TRUST_BADGES.map((badge) => (
        <motion.li
          key={badge.label}
          variants={
            reduceMotion
              ? undefined
              : {
                  hidden: { opacity: 0, y: 12 },
                  visible: {
                    opacity: 1,
                    y: 0,
                    transition: { duration: 0.55, ease: luxuryEase },
                  },
                }
          }
          className={cn(
            "rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5",
            "font-sans text-[0.65rem] font-medium tracking-[0.08em] text-white/75 backdrop-blur-md",
            "transition-colors duration-300 hover:border-gold/35 hover:text-gold"
          )}
        >
          {badge.label}
        </motion.li>
      ))}
    </motion.ul>
  );
}
