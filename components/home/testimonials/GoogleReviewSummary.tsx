"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Star } from "lucide-react";
import { GOOGLE_REVIEW_SUMMARY } from "@/data/testimonials";
import { luxuryEase } from "@/lib/motion";
import { cn } from "@/lib/utils";

type GoogleReviewSummaryProps = {
  className?: string;
};

/**
 * Premium Google review summary — future API ready.
 */
export function GoogleReviewSummary({ className }: GoogleReviewSummaryProps) {
  const reduceMotion = useReducedMotion();
  const {
    rating,
    maxRating,
    label,
    verifiedLabel,
    reviewCount,
    reviewCountLabel,
  } = GOOGLE_REVIEW_SUMMARY;

  return (
    <motion.aside
      aria-label="Google review summary"
      data-reviews-source="google"
      data-api-ready="true"
      className={cn(
        "relative overflow-hidden rounded-2xl border border-gold/25 bg-white/70 p-6 shadow-floating backdrop-blur-xl tablet:p-8",
        "hover-glass-reflection",
        className
      )}
      initial={reduceMotion ? false : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-8%" }}
      transition={{ duration: 0.65, ease: luxuryEase }}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute -right-12 -top-12 size-40 rounded-full bg-gold/15 blur-3xl"
      />

      <div className="relative flex flex-col items-center gap-4 text-center tablet:flex-row tablet:items-center tablet:justify-between tablet:text-left">
        <div>
          <div
            className="flex justify-center gap-1 tablet:justify-start"
            aria-hidden
          >
            {Array.from({ length: 5 }).map((_, i) => (
              <Star
                key={i}
                className={cn(
                  "size-5",
                  i < Math.round(rating)
                    ? "fill-gold text-gold"
                    : "text-border"
                )}
              />
            ))}
          </div>
          <p className="mt-3 font-display text-h2 text-dark tabular-nums">
            {rating.toFixed(1)}{" "}
            <span className="text-h4 text-muted-foreground">/ {maxRating}</span>
          </p>
          <p className="mt-1 font-sans text-small text-muted-foreground">
            {label}
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3 tablet:justify-end">
          <span className="rounded-full border border-gold/30 bg-gold/10 px-4 py-2 text-caption text-gold-accent">
            {verifiedLabel}
          </span>
          <span className="rounded-full border border-border/70 bg-white/80 px-4 py-2 font-sans text-small text-foreground">
            <span className="font-semibold tabular-nums">{reviewCount}+</span>{" "}
            {reviewCountLabel}
          </span>
        </div>
      </div>
    </motion.aside>
  );
}
