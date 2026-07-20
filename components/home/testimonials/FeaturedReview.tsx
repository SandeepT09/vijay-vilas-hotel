"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { Star } from "lucide-react";
import type { Testimonial } from "@/data/testimonials";
import { luxuryEase } from "@/lib/motion";
import { cn } from "@/lib/utils";

type FeaturedReviewProps = {
  review: Testimonial;
  className?: string;
};

/**
 * Large featured guest story card.
 */
export function FeaturedReview({ review, className }: FeaturedReviewProps) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.article
      className={cn(
        "relative overflow-hidden rounded-2xl border border-gold/25 bg-white/70 shadow-floating backdrop-blur-xl",
        "hover-glass-reflection",
        className
      )}
      initial={reduceMotion ? false : { opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-10%" }}
      transition={{ duration: 0.75, ease: luxuryEase }}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute -right-20 -top-20 size-72 rounded-full bg-gold/15 blur-3xl"
      />

      <div className="relative grid items-center gap-8 p-8 tablet:p-10 laptop:grid-cols-[auto_1fr] laptop:gap-12 laptop:p-14">
        <div className="relative mx-auto size-28 overflow-hidden rounded-full border border-gold/30 shadow-medium tablet:size-36">
          <Image
            src={review.avatar}
            alt={`Portrait of ${review.name}`}
            fill
            sizes="144px"
            className="object-cover"
          />
        </div>

        <div className="text-center laptop:text-left">
          <p className="text-caption text-gold-accent">Featured Guest Story</p>
          <div
            className="mt-3 flex justify-center gap-1 laptop:justify-start"
            aria-label={`${review.rating} out of 5 stars`}
          >
            {Array.from({ length: review.rating }).map((_, i) => (
              <Star
                key={i}
                className="size-4 fill-gold text-gold"
                aria-hidden
              />
            ))}
          </div>
          <span
            aria-hidden
            className="mt-4 block font-display text-5xl leading-none text-gold/45"
          >
            “
          </span>
          <blockquote className="mt-2">
            <p className="font-display text-h3 italic leading-snug text-dark text-balance tablet:text-h2">
              {review.review}
            </p>
          </blockquote>
          <footer className="mt-6">
            <p className="font-sans text-body font-semibold text-foreground">
              {review.name}
            </p>
            <p className="mt-1 text-caption text-gold-accent">
              {review.city} · {review.stayType} · {review.date}
            </p>
          </footer>
        </div>
      </div>
    </motion.article>
  );
}
