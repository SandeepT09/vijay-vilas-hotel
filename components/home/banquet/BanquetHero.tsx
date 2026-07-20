"use client";

import Image from "next/image";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { useRef } from "react";
import { BANQUET_HERO, BANQUET_STORY } from "@/lib/banquet";
import { luxuryEase } from "@/lib/motion";

/**
 * Cinematic fullscreen banquet hero — parallax, soft zoom, text reveal.
 */
export function BanquetHero() {
  const reduceMotion = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", reduceMotion ? "0%" : "18%"]);
  const scale = useTransform(
    scrollYProgress,
    [0, 1],
    [1, reduceMotion ? 1 : 1.08]
  );
  const opacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.35]);

  return (
    <header
      ref={ref}
      className="relative flex min-h-[78vh] items-end overflow-hidden tablet:min-h-[85vh] laptop:min-h-[90vh]"
      aria-labelledby="banquet-hero-heading"
    >
      <motion.div
        className="absolute inset-0"
        style={{ y, scale }}
        aria-hidden
      >
        <Image
          src={BANQUET_HERO.image}
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
      </motion.div>

      <div
        aria-hidden
        className="absolute inset-0 bg-gradient-to-t from-dark via-dark/55 to-dark/25"
      />
      <div
        aria-hidden
        className="absolute inset-0 bg-gradient-to-r from-dark/40 via-transparent to-dark/20"
      />

      <motion.div
        className="relative z-10 mx-auto w-full max-w-[var(--container-max)] px-4 pb-16 tablet:px-6 tablet:pb-20 laptop:px-8 laptop:pb-24 desktop:px-10"
        style={{ opacity }}
      >
        <motion.p
          className="text-caption text-gold"
          initial={reduceMotion ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: luxuryEase }}
        >
          {BANQUET_HERO.overlayLabel}
        </motion.p>
        <motion.h2
          id="banquet-hero-heading"
          className="mt-4 max-w-3xl font-display text-[clamp(2.25rem,5vw,4.25rem)] leading-[1.08] text-white text-balance"
          initial={reduceMotion ? false : { opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.12, ease: luxuryEase }}
        >
          {BANQUET_STORY.headline}
        </motion.h2>
        <motion.p
          className="mt-5 max-w-xl font-sans text-body-lg leading-relaxed text-white/80"
          initial={reduceMotion ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.22, ease: luxuryEase }}
        >
          {BANQUET_STORY.subheading}
        </motion.p>
      </motion.div>
    </header>
  );
}
