"use client";

import { motion, useReducedMotion } from "framer-motion";
import { GALLERY_COPY } from "@/data/gallery";
import { luxuryEase } from "@/lib/motion";
import { cn } from "@/lib/utils";

type GalleryHeroProps = {
  className?: string;
};

/**
 * Section header + elegant intro storytelling.
 */
export function GalleryHero({ className }: GalleryHeroProps) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.header
      className={cn("mx-auto max-w-3xl text-center", className)}
      initial={reduceMotion ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-10%" }}
      transition={{ duration: 0.75, ease: luxuryEase }}
    >
      <p className="text-caption text-gold-accent">
        <span className="mr-3 inline-block h-px w-8 translate-y-[-0.2em] bg-gold align-middle" />
        {GALLERY_COPY.eyebrow}
        <span className="ml-3 inline-block h-px w-8 translate-y-[-0.2em] bg-gold align-middle" />
      </p>
      <h2
        id="gallery-heading"
        className="mt-5 font-display text-h1 text-dark text-balance"
      >
        {GALLERY_COPY.headline}
      </h2>
      <p className="mx-auto mt-5 max-w-2xl font-sans text-body-lg leading-relaxed text-muted-foreground">
        {GALLERY_COPY.subheading}
      </p>
      <div className="mx-auto mt-10 max-w-2xl space-y-4 border-t border-gold/20 pt-10 font-display text-h4 leading-snug text-dark text-balance tablet:text-h3">
        {GALLERY_COPY.intro.map((line) => (
          <p key={line}>{line}</p>
        ))}
      </div>
    </motion.header>
  );
}
