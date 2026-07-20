"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { banquetTestimonials } from "@/lib/banquet";
import { luxuryEase } from "@/lib/motion";
import { cn } from "@/lib/utils";

type TestimonialsProps = {
  className?: string;
};

/**
 * Celebration client quotation — embedded in banquet experience.
 */
export function Testimonials({ className }: TestimonialsProps) {
  const reduceMotion = useReducedMotion();
  const testimonial = banquetTestimonials[0];
  if (!testimonial) return null;

  return (
    <figure
      className={cn(
        "relative overflow-hidden rounded-2xl border border-gold/20 bg-white/60 shadow-floating backdrop-blur-xl",
        className
      )}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute -right-20 -top-20 size-64 rounded-full bg-gold/15 blur-3xl"
      />

      <motion.div
        className="relative grid items-center gap-8 p-8 tablet:p-10 laptop:grid-cols-[auto_1fr] laptop:gap-12 laptop:p-14"
        initial={reduceMotion ? false : { opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-10%" }}
        transition={{ duration: 0.75, ease: luxuryEase }}
      >
        <div className="relative mx-auto size-28 overflow-hidden rounded-full border border-gold/30 shadow-medium tablet:size-32">
          <Image
            src={testimonial.photo}
            alt={testimonial.photoAlt}
            fill
            sizes="128px"
            className="object-cover"
          />
        </div>

        <blockquote className="text-center laptop:text-left">
          <span
            aria-hidden
            className="font-display text-5xl leading-none text-gold/50"
          >
            “
          </span>
          <p className="mt-2 font-display text-h3 italic leading-snug text-dark text-balance tablet:text-h2">
            {testimonial.quote}
          </p>
          <figcaption className="mt-6">
            <cite className="not-italic">
              <span className="block font-sans text-body font-semibold text-foreground">
                {testimonial.name}
              </span>
              <span className="mt-1 block text-caption text-gold-accent">
                {testimonial.occasion}
              </span>
            </cite>
          </figcaption>
        </blockquote>
      </motion.div>
    </figure>
  );
}
