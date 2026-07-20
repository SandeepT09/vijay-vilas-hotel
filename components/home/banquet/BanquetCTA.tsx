"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useReservationModal } from "@/components/layout/ReservationContext";
import { BANQUET_CTA } from "@/lib/banquet";
import { luxuryEase } from "@/lib/motion";
import { cn } from "@/lib/utils";

type BanquetCTAProps = {
  className?: string;
};

/**
 * Plan Your Event — opens reservation with Event Booking preselected.
 */
export function BanquetCTA({ className }: BanquetCTAProps) {
  const reduceMotion = useReducedMotion();
  const { openReserve } = useReservationModal();

  return (
    <motion.div
      className={cn(
        "relative overflow-hidden rounded-2xl border border-gold/25 bg-dark px-6 py-14 text-center shadow-large tablet:px-10 tablet:py-16 laptop:px-16 laptop:py-20",
        className
      )}
      initial={reduceMotion ? false : { opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-10%" }}
      transition={{ duration: 0.75, ease: luxuryEase }}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute -left-24 top-0 size-72 rounded-full bg-gold/20 blur-3xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -right-16 bottom-0 size-64 rounded-full bg-gold-accent/15 blur-3xl"
      />

      <p className="relative text-caption text-gold">Begin the Story</p>
      <h3 className="relative mx-auto mt-4 max-w-2xl font-display text-h2 text-white text-balance laptop:text-h1">
        {BANQUET_CTA.headline}
      </h3>
      <p className="relative mx-auto mt-5 max-w-xl font-sans text-body-lg leading-relaxed text-white/75">
        {BANQUET_CTA.body}
      </p>

      <button
        type="button"
        onClick={() => openReserve({ roomType: "event-booking" })}
        aria-haspopup="dialog"
        aria-label="Plan your event — open reservation"
        className={cn(
          "group relative mt-10 inline-flex h-14 items-center justify-center overflow-hidden rounded-2xl px-10",
          "bg-gold font-sans text-button font-semibold text-dark shadow-gold",
          "transition-all duration-300 hover:scale-[1.02] hover:bg-gold-accent hover:text-white",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-dark",
          "hover-gold-shine motion-reduce:hover:scale-100"
        )}
      >
        <span className="relative z-10">{BANQUET_CTA.buttonLabel}</span>
      </button>
    </motion.div>
  );
}
