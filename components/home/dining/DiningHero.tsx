"use client";

import Image from "next/image";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { useRef } from "react";
import { DINING_HERO } from "@/lib/dining";
import { luxuryEase } from "@/lib/motion";

/**
 * Full-width immersive dining hero — parallax, overlay, text reveal.
 */
export function DiningHero() {
  const reduceMotion = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const y = useTransform(
    scrollYProgress,
    [0, 1],
    ["0%", reduceMotion ? "0%" : "16%"]
  );
  const scale = useTransform(
    scrollYProgress,
    [0, 1],
    [1, reduceMotion ? 1 : 1.07]
  );
  const opacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.4]);

  return (
    <header
      ref={ref}
      className="relative flex min-h-[76vh] items-end overflow-hidden tablet:min-h-[84vh] laptop:min-h-[88vh]"
      aria-labelledby="dining-hero-heading"
    >
      <motion.div className="absolute inset-0" style={{ y, scale }} aria-hidden>
        <Image
          src={DINING_HERO.image}
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
      </motion.div>

      <div
        aria-hidden
        className="absolute inset-0 bg-gradient-to-t from-dark via-dark/60 to-dark/30"
      />
      <div
        aria-hidden
        className="absolute inset-0 bg-gradient-to-r from-dark/45 via-transparent to-dark/20"
      />

      <motion.div
        className="relative z-10 mx-auto w-full max-w-[var(--container-max)] px-4 pb-16 tablet:px-6 tablet:pb-20 laptop:px-8 laptop:pb-24 desktop:px-10"
        style={{ opacity }}
      >
        <motion.p
          className="text-caption text-gold"
          initial={reduceMotion ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: luxuryEase }}
        >
          {DINING_HERO.overlayLabel}
        </motion.p>
        <motion.h2
          id="dining-hero-heading"
          className="mt-4 max-w-3xl font-display text-[clamp(2.15rem,4.8vw,4rem)] leading-[1.08] text-white text-balance"
          initial={reduceMotion ? false : { opacity: 0, y: 26 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.1, ease: luxuryEase }}
        >
          {DINING_HERO.headline}
        </motion.h2>
        <motion.p
          className="mt-5 max-w-2xl font-sans text-body-lg leading-relaxed text-white/80"
          initial={reduceMotion ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.2, ease: luxuryEase }}
        >
          {DINING_HERO.subheading}
        </motion.p>
      </motion.div>
    </header>
  );
}
