"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  AnimatePresence,
} from "framer-motion";
import {
  HERO_IMAGES,
  HERO_SLIDE_INTERVAL,
  HERO_VIDEO_SRC,
} from "@/lib/hero";
import { cn } from "@/lib/utils";

type HeroBackgroundProps = {
  className?: string;
};

/**
 * Full-bleed cinematic background — slideshow / optional video,
 * luxury gradient, vignette, grain, soft light, subtle parallax.
 */
export function HeroBackground({ className }: HeroBackgroundProps) {
  const reduceMotion = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [videoFailed, setVideoFailed] = useState(false);
  const useVideo = Boolean(HERO_VIDEO_SRC) && !videoFailed && !reduceMotion;

  const { scrollY } = useScroll();
  const y = useTransform(
    scrollY,
    [0, 600],
    reduceMotion ? [0, 0] : [0, 120]
  );
  const scale = useTransform(
    scrollY,
    [0, 600],
    reduceMotion ? [1, 1] : [1.08, 1.16]
  );

  useEffect(() => {
    if (useVideo || reduceMotion || HERO_IMAGES.length <= 1) return;
    const id = window.setInterval(() => {
      setIndex((i) => (i + 1) % HERO_IMAGES.length);
    }, HERO_SLIDE_INTERVAL);
    return () => window.clearInterval(id);
  }, [useVideo, reduceMotion]);

  const current = HERO_IMAGES[index] ?? HERO_IMAGES[0];

  return (
    <div
      className={cn("absolute inset-0 overflow-hidden bg-dark", className)}
      aria-hidden
    >
      <motion.div className="absolute inset-0 will-change-transform" style={{ y, scale }}>
        {useVideo ? (
          <video
            className="absolute inset-0 size-full object-cover"
            autoPlay
            muted
            loop
            playsInline
            poster={HERO_IMAGES[0]?.src}
            onError={() => setVideoFailed(true)}
          >
            <source src={HERO_VIDEO_SRC} />
          </video>
        ) : (
          <AnimatePresence mode="sync" initial={false}>
            <motion.div
              key={current.src}
              className="absolute inset-0"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
            >
              <Image
                src={current.src}
                alt=""
                fill
                priority={index === 0}
                quality={85}
                sizes="100vw"
                className="object-cover"
              />
            </motion.div>
          </AnimatePresence>
        )}
      </motion.div>

      {/* Dark luxury gradient */}
      <div className="absolute inset-0 bg-gradient-to-r from-dark/85 via-dark/45 to-dark/55" />
      <div className="absolute inset-0 bg-gradient-to-t from-dark via-dark/30 to-dark/40" />

      {/* Soft vignette */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_35%,rgba(14,17,22,0.55)_100%)]" />

      {/* Floating gold light */}
      {!reduceMotion && (
        <motion.div
          className="pointer-events-none absolute -left-1/4 top-1/4 size-[50vw] rounded-full bg-gold/10 blur-3xl"
          animate={{ opacity: [0.15, 0.28, 0.15], x: [0, 40, 0] }}
          transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
        />
      )}

      {/* Subtle animated grain */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.07] mix-blend-overlay"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
          backgroundSize: "160px 160px",
        }}
      />

      {/* Screen-reader announcement of current slide */}
      <span className="sr-only">{current.alt}</span>
    </div>
  );
}
