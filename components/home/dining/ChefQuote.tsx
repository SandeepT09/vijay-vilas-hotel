"use client";

import { motion, useReducedMotion } from "framer-motion";
import { DINING_CHEF_QUOTE } from "@/lib/dining";
import { luxuryEase } from "@/lib/motion";
import { cn } from "@/lib/utils";

type ChefQuoteProps = {
  className?: string;
};

/**
 * Luxury chef philosophy quotation card.
 */
export function ChefQuote({ className }: ChefQuoteProps) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.aside
      aria-label="Chef philosophy"
      className={cn(
        "relative overflow-hidden rounded-2xl border border-gold/25 bg-white/70 p-8 shadow-floating backdrop-blur-xl tablet:p-10 laptop:p-12",
        "hover-glass-reflection",
        className
      )}
      initial={reduceMotion ? false : { opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-10%" }}
      transition={{ duration: 0.7, ease: luxuryEase }}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute -right-16 -top-16 size-56 rounded-full bg-gold/15 blur-3xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-20 -left-10 size-48 rounded-full bg-gold-accent/10 blur-3xl"
      />

      <p className="relative text-caption text-gold-accent">Chef Philosophy</p>
      <div className="relative mt-4 h-px w-12 bg-gold" aria-hidden />
      <blockquote className="relative mt-6">
        <p className="font-display text-h3 italic leading-snug text-dark text-balance tablet:text-h2">
          “{DINING_CHEF_QUOTE}”
        </p>
      </blockquote>
      <p className="relative mt-6 font-sans text-small text-muted-foreground">
        — The Culinary Team, Vijay Vilas Luxury Hotel
      </p>
    </motion.aside>
  );
}
