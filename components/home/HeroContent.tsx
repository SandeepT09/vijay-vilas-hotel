"use client";

import { motion, useReducedMotion } from "framer-motion";
import {
  HERO_EYEBROW,
  HERO_HEADLINE,
  HERO_SOCIAL_PROOF,
  HERO_SUBTITLE,
} from "@/lib/hero";
import { HeroTextReveal } from "@/components/home/AnimationWrapper";
import { luxuryEase } from "@/lib/motion";
import { cn } from "@/lib/utils";

type HeroContentProps = {
  className?: string;
};

/**
 * Eyebrow, headline (line reveals), subtitle, and quiet social proof.
 */
export function HeroContent({ className }: HeroContentProps) {
  const reduceMotion = useReducedMotion();

  return (
    <div className={cn("relative max-w-3xl", className)}>
      <HeroTextReveal
        delay={0.15}
        as="p"
        className="mb-5 font-sans text-[0.68rem] font-semibold uppercase tracking-[0.34em] text-gold tablet:text-[0.72rem]"
      >
        {HERO_EYEBROW}
      </HeroTextReveal>

      <h1 className="font-display font-medium tracking-tight text-white">
        <HeroTextReveal
          delay={0.28}
          className="text-[clamp(2.5rem,6vw,4.75rem)] leading-[1.05]"
        >
          {HERO_HEADLINE.lineOne}
        </HeroTextReveal>
        <HeroTextReveal
          delay={0.42}
          className="mt-2 text-[clamp(1.5rem,3.2vw,2.5rem)] leading-[1.15] text-white/90"
        >
          {HERO_HEADLINE.lineTwo}
        </HeroTextReveal>
      </h1>

      <motion.p
        className="mt-6 max-w-xl font-sans text-[0.95rem] leading-relaxed text-white/65 tablet:text-body-lg"
        initial={reduceMotion ? false : { opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.7, duration: 0.8, ease: luxuryEase }}
      >
        {HERO_SUBTITLE}
      </motion.p>

      <motion.div
        className="mt-8 flex items-center gap-3"
        initial={reduceMotion ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 0.7, ease: luxuryEase }}
        aria-label={HERO_SOCIAL_PROOF.label}
      >
        <span className="text-caption text-gold">{HERO_SOCIAL_PROOF.rating}</span>
        <span className="h-px w-8 bg-gold/40" aria-hidden />
        <span className="font-sans text-[0.7rem] tracking-[0.12em] text-white/50 uppercase">
          {HERO_SOCIAL_PROOF.label}
        </span>
      </motion.div>
    </div>
  );
}
