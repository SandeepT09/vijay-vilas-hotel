"use client";

import { motion, useReducedMotion } from "framer-motion";
import { eventTimeline } from "@/lib/banquet";
import { luxuryEase } from "@/lib/motion";
import { cn } from "@/lib/utils";

type EventTimelineProps = {
  className?: string;
};

/**
 * Luxury vertical celebration journey timeline.
 */
export function EventTimeline({ className }: EventTimelineProps) {
  const reduceMotion = useReducedMotion();

  return (
    <div className={cn("relative", className)}>
      <header className="mx-auto mb-12 max-w-2xl text-center">
        <p className="text-caption text-gold-accent">Your Journey</p>
        <h3 className="mt-3 font-display text-h2 text-dark text-balance">
          From First Inquiry to Forever Memories
        </h3>
      </header>

      <ol className="relative mx-auto max-w-2xl space-y-0" aria-label="Event planning timeline">
        <span
          aria-hidden
          className="absolute left-[1.15rem] top-3 bottom-3 w-px bg-gradient-to-b from-gold via-gold/40 to-transparent tablet:left-1/2 tablet:-translate-x-px"
        />

        {eventTimeline.map((step, index) => {
          const isEven = index % 2 === 0;
          return (
            <motion.li
              key={step.id}
              className={cn(
                "relative grid gap-4 pb-12 last:pb-0 tablet:grid-cols-2 tablet:gap-10"
              )}
              initial={reduceMotion ? false : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-12%" }}
              transition={{
                duration: 0.6,
                delay: Math.min(index * 0.06, 0.3),
                ease: luxuryEase,
              }}
            >
              <div
                className={cn(
                  "pl-12 tablet:pl-0",
                  isEven
                    ? "tablet:col-start-1 tablet:text-right tablet:pr-10"
                    : "tablet:col-start-2 tablet:pl-10"
                )}
              >
                <p className="text-caption text-gold-accent">
                  Step {String(index + 1).padStart(2, "0")}
                </p>
                <h4 className="mt-2 font-display text-h4 text-dark">
                  {step.title}
                </h4>
                <p className="mt-2 font-sans text-body leading-relaxed text-muted-foreground">
                  {step.description}
                </p>
              </div>

              <span
                aria-hidden
                className={cn(
                  "absolute left-2 top-1 flex size-6 items-center justify-center rounded-full border border-gold/50 bg-white shadow-soft",
                  "tablet:left-1/2 tablet:-translate-x-1/2"
                )}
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
