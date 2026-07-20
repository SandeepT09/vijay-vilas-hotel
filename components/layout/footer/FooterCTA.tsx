"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { useReservationModal } from "@/components/layout/ReservationContext";
import { Container } from "@/components/common/Container";
import { FOOTER_CTA } from "@/data/footer";
import { luxuryEase } from "@/lib/motion";
import { cn } from "@/lib/utils";

type FooterCTAProps = {
  className?: string;
};

/**
 * Premium pre-footer CTA band.
 */
export function FooterCTA({ className }: FooterCTAProps) {
  const reduceMotion = useReducedMotion();
  const { openReserve } = useReservationModal();

  return (
    <section
      aria-labelledby="footer-cta-heading"
      className={cn("relative overflow-hidden bg-[#F8F7F4]", className)}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute -left-20 top-0 size-64 rounded-full bg-gold/15 blur-3xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -right-16 bottom-0 size-56 rounded-full bg-gold-accent/10 blur-3xl"
      />

      <Container className="relative py-16 text-center tablet:py-20 laptop:py-24">
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10%" }}
          transition={{ duration: 0.75, ease: luxuryEase }}
        >
          <div className="mx-auto mb-6 h-px w-14 bg-gold" aria-hidden />
          <h2
            id="footer-cta-heading"
            className="mx-auto max-w-2xl font-display text-h2 text-dark text-balance laptop:text-h1"
          >
            {FOOTER_CTA.headline}
          </h2>
          <p className="mx-auto mt-5 max-w-xl font-sans text-body-lg leading-relaxed text-muted-foreground">
            {FOOTER_CTA.description}
          </p>
          <div className="mt-10 flex flex-col items-center justify-center gap-3 tablet:flex-row">
            <button
              type="button"
              onClick={() => openReserve()}
              aria-haspopup="dialog"
              className={cn(
                "inline-flex h-14 min-w-[200px] items-center justify-center rounded-2xl px-8",
                "bg-gold font-sans text-button font-semibold text-dark shadow-gold",
                "transition-all duration-300 hover:scale-[1.02] hover:bg-gold-accent hover:text-white",
                "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold",
                "hover-gold-shine motion-reduce:hover:scale-100"
              )}
            >
              {FOOTER_CTA.primaryLabel}
            </button>
            <Link
              href={FOOTER_CTA.secondaryHref}
              className={cn(
                "inline-flex h-14 min-w-[200px] items-center justify-center rounded-2xl border border-border px-8",
                "font-sans text-button font-semibold text-dark",
                "transition-all duration-300 hover:border-gold hover:bg-gold/10",
                "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
              )}
            >
              {FOOTER_CTA.secondaryLabel}
            </Link>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
