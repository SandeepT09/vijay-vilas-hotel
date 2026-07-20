"use client";

import { motion, useReducedMotion } from "framer-motion";
import { dayItinerary } from "@/data/destination";
import { luxuryEase } from "@/lib/motion";
import { cn } from "@/lib/utils";

type ItineraryProps = {
  className?: string;
};

/**
 * Plan Your Day — vertical luxury itinerary.
 */
export function Itinerary({ className }: ItineraryProps) {
  const reduceMotion = useReducedMotion();

  return (
    <div className={cn("relative", className)}>
      <header className="mx-auto mb-12 max-w-2xl text-center">
        <p className="text-caption text-gold-accent">Plan Your Day</p>
        <h3 className="mt-3 font-display text-h2 text-dark text-balance">
          A Perfect Day in Kannauj
        </h3>
        <p className="mt-3 font-sans text-body text-muted-foreground">
          From breakfast at Vijay Vilas to perfume trails and evening dinner—composed for ease.
        </p>
      </header>

      <ol
        className="relative mx-auto max-w-2xl"
        aria-label="Suggested day itinerary"
      >
        <span
          aria-hidden
          className="absolute left-[1.15rem] top-3 bottom-3 w-px bg-gradient-to-b from-gold via-gold/40 to-transparent tablet:left-1/2 tablet:-translate-x-px"
        />

        {dayItinerary.map((step, index) => {
          const isEven = index % 2 === 0;
          return (
            <motion.li
              key={step.id}
              className="relative grid gap-4 pb-12 last:pb-0 tablet:grid-cols-2 tablet:gap-10"
              initial={reduceMotion ? false : { opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-12%" }}
              transition={{
                duration: 0.55,
                delay: Math.min(index * 0.05, 0.28),
                ease: luxuryEase,
              }}
            >
              <div
                className={cn(
                  "pl-12 tablet:pl-0",
                  isEven
                    ? "tablet:col-start-1 tablet:pr-10 tablet:text-right"
                    : "tablet:col-start-2 tablet:pl-10"
                )}
              >
                <p className="text-caption text-gold-accent">{step.time}</p>
                <h4 className="mt-2 font-display text-h4 text-dark">
                  {step.title}
                </h4>
                <p className="mt-2 font-sans text-body leading-relaxed text-muted-foreground">
                  {step.description}
                </p>
              </div>
              <span
                aria-hidden
                className="absolute left-2 top-1 flex size-6 items-center justify-center rounded-full border border-gold/50 bg-white shadow-soft tablet:left-1/2 tablet:-translate-x-1/2"
              >
                <span className="size-2 rounded-full bg-gold" />
              </span>
            </motion.li>
          );
        })}
      </ol>
    </div>
  );
}
