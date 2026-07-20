"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useReservationModal } from "@/components/layout/ReservationContext";
import { CONTACT_COPY, HOTEL_CONTACT } from "@/data/contact";
import { luxuryEase } from "@/lib/motion";
import { cn } from "@/lib/utils";

type ContactCTAProps = {
  className?: string;
};

/**
 * Closing concierge CTA — reserve or call.
 */
export function ContactCTA({ className }: ContactCTAProps) {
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

      <p className="relative text-caption text-gold">Hospitality Awaits</p>
      <h3 className="relative mx-auto mt-4 max-w-2xl font-display text-h2 text-white text-balance laptop:text-h1">
        {CONTACT_COPY.ctaHeadline}
      </h3>
      <p className="relative mx-auto mt-5 max-w-xl font-sans text-body-lg leading-relaxed text-white/75">
        {CONTACT_COPY.ctaBody}
      </p>

      <div className="relative mt-10 flex flex-col items-center justify-center gap-3 tablet:flex-row">
        <button
          type="button"
          onClick={() => openReserve()}
          aria-haspopup="dialog"
          className={cn(
            "inline-flex h-14 min-w-[200px] items-center justify-center rounded-2xl px-8",
            "bg-gold font-sans text-button font-semibold text-dark shadow-gold",
            "transition-all duration-300 hover:scale-[1.02] hover:bg-gold-accent hover:text-white",
            "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-dark",
            "hover-gold-shine motion-reduce:hover:scale-100"
          )}
        >
          {CONTACT_COPY.primaryCta}
        </button>
        <a
          href={HOTEL_CONTACT.phoneHref}
          className={cn(
            "inline-flex h-14 min-w-[200px] items-center justify-center rounded-2xl border border-white/25 px-8",
            "font-sans text-button font-semibold text-white",
            "transition-all duration-300 hover:border-gold hover:bg-white/5",
            "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
          )}
        >
          {CONTACT_COPY.secondaryCta}
        </a>
      </div>
    </motion.div>
  );
}
