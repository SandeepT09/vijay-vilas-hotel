"use client";

import { motion, useReducedMotion } from "framer-motion";
import { GALLERY_COPY } from "@/data/gallery";
import { luxuryEase } from "@/lib/motion";
import { cn } from "@/lib/utils";

type GalleryQuoteProps = {
  className?: string;
};

/**
 * Large luxury exhibition quote.
 */
export function GalleryQuote({ className }: GalleryQuoteProps) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.aside
      aria-label="Gallery quotation"
      className={cn(
        "relative overflow-hidden rounded-2xl border border-gold/20 bg-white/65 px-8 py-14 text-center shadow-floating backdrop-blur-xl tablet:px-12 tablet:py-16 laptop:py-20",
        className
      )}
      initial={reduceMotion ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-10%" }}
      transition={{ duration: 0.75, ease: luxuryEase }}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute -left-20 top-0 size-64 rounded-full bg-gold/15 blur-3xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -right-16 bottom-0 size-56 rounded-full bg-gold-accent/10 blur-3xl"
      />
      <div className="relative mx-auto mb-6 h-px w-14 bg-gold" aria-hidden />
      <blockquote>
        <p className="mx-auto max-w-3xl font-display text-h2 italic leading-snug text-dark text-balance laptop:text-h1">
          “{GALLERY_COPY.quote}”
        </p>
      </blockquote>
      <p className="relative mt-6 font-sans text-small text-muted-foreground">
        Vijay Vilas Luxury Hotel · Kannauj
      </p>
    </motion.aside>
  );
}
