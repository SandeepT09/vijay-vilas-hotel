"use client";

import { useCallback, useMemo, useState } from "react";
import dynamic from "next/dynamic";
import { motion, useReducedMotion } from "framer-motion";
import { Container } from "@/components/common/Container";
import { FeaturedReview } from "@/components/home/testimonials/FeaturedReview";
import { ReviewFilters } from "@/components/home/testimonials/ReviewFilters";
import { ReviewGrid } from "@/components/home/testimonials/ReviewGrid";
import { TrustMetrics } from "@/components/home/testimonials/TrustMetrics";
import { WhyGuestsLoveUs } from "@/components/home/testimonials/WhyGuestsLoveUs";
import { Awards } from "@/components/home/testimonials/Awards";
import { useReservationModal } from "@/components/layout/ReservationContext";
import {
  TESTIMONIALS_COPY,
  filterTestimonials,
  getFeaturedTestimonial,
  socialProofStrip,
  testimonials,
  type StayType,
} from "@/data/testimonials";
import { luxuryEase } from "@/lib/motion";
import { cn } from "@/lib/utils";

const VideoReview = dynamic(
  () =>
    import("@/components/home/testimonials/VideoReview").then(
      (m) => m.VideoReview
    ),
  { ssr: false }
);

/**
 * Guest Stories & Trust Experience.
 */
export function Testimonials() {
  const reduceMotion = useReducedMotion();
  const { openReserve } = useReservationModal();
  const [filter, setFilter] = useState<StayType>("All");

  const filtered = useMemo(
    () => filterTestimonials(testimonials, filter),
    [filter]
  );

  const featured =
    getFeaturedTestimonial(filtered) ??
    getFeaturedTestimonial(testimonials);

  const onFilter = useCallback((next: StayType) => setFilter(next), []);

  return (
    <section
      id="testimonials"
      aria-labelledby="testimonials-heading"
      className="relative scroll-mt-24 overflow-hidden"
    >
      <div aria-hidden className="absolute inset-0 bg-[#F8F7F4]" />
      <div
        aria-hidden
        className="pointer-events-none absolute -right-40 top-24 size-[36rem] rounded-full bg-gold/12 blur-3xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -left-32 top-[40%] size-[28rem] rounded-full bg-gold-accent/8 blur-3xl"
      />

      <Container className="relative py-20 tablet:py-28 laptop:py-32">
        {/* Header + intro */}
        <motion.header
          className="mx-auto mb-12 max-w-3xl text-center laptop:mb-16"
          initial={reduceMotion ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10%" }}
          transition={{ duration: 0.75, ease: luxuryEase }}
        >
          <p className="text-caption text-gold-accent">
            <span className="mr-3 inline-block h-px w-8 translate-y-[-0.2em] bg-gold align-middle" />
            {TESTIMONIALS_COPY.eyebrow}
            <span className="ml-3 inline-block h-px w-8 translate-y-[-0.2em] bg-gold align-middle" />
          </p>
          <h2
            id="testimonials-heading"
            className="mt-5 font-display text-h1 text-dark text-balance"
          >
            {TESTIMONIALS_COPY.headline}
          </h2>
          <p className="mx-auto mt-5 max-w-2xl font-sans text-body-lg leading-relaxed text-muted-foreground">
            {TESTIMONIALS_COPY.subheading}
          </p>
          <div className="mx-auto mt-10 max-w-2xl space-y-4 border-t border-gold/20 pt-10 font-display text-h4 leading-snug text-dark text-balance tablet:text-h3">
            {TESTIMONIALS_COPY.intro.map((line) => (
              <p key={line}>{line}</p>
            ))}
          </div>
        </motion.header>

        <TrustMetrics className="mb-16 laptop:mb-20" />

        {featured ? (
          <FeaturedReview review={featured} className="mb-12 laptop:mb-16" />
        ) : null}

        <div className="mb-8 flex justify-center laptop:mb-10">
          <ReviewFilters active={filter} onChange={onFilter} />
        </div>

        <ReviewGrid reviews={filtered} />
      </Container>

      {/* Social proof strip */}
      <div className="relative border-y border-border/50 bg-white/50">
        <Container className="py-6">
          <ul
            className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3"
            role="list"
            aria-label="Trusted by"
          >
            {socialProofStrip.map((item) => (
              <li
                key={item.id}
                className="font-sans text-small font-medium tracking-wide text-muted-foreground"
              >
                <span className="mr-2 inline-block size-1.5 rounded-full bg-gold align-middle" />
                {item.label}
              </li>
            ))}
          </ul>
        </Container>
      </div>

      <Container className="relative py-20 tablet:py-28 laptop:py-32">
        <div className="mb-16 laptop:mb-20">
          <VideoReview />
        </div>

        <div className="mb-16 laptop:mb-20">
          <WhyGuestsLoveUs />
        </div>

        <div className="mb-16 laptop:mb-20">
          <Awards />
        </div>

        {/* Large quote + CTA */}
        <motion.div
          className={cn(
            "relative overflow-hidden rounded-2xl border border-gold/25 bg-dark px-6 py-14 text-center shadow-large tablet:px-10 tablet:py-16 laptop:px-16 laptop:py-20"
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

          <p className="relative text-caption text-gold">Your Story Awaits</p>
          <h3 className="relative mx-auto mt-4 max-w-2xl font-display text-h2 text-white text-balance laptop:text-h1">
            {TESTIMONIALS_COPY.ctaHeadline}
          </h3>
          <p className="relative mx-auto mt-5 max-w-xl font-sans text-body-lg leading-relaxed text-white/75">
            {TESTIMONIALS_COPY.ctaBody}
          </p>
          <button
            type="button"
            onClick={() => openReserve()}
            aria-haspopup="dialog"
            aria-label="Reserve your stay"
            className={cn(
              "group relative mt-10 inline-flex h-14 items-center justify-center overflow-hidden rounded-2xl px-10",
              "bg-gold font-sans text-button font-semibold text-dark shadow-gold",
              "transition-all duration-300 hover:scale-[1.02] hover:bg-gold-accent hover:text-white",
              "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-dark",
              "hover-gold-shine motion-reduce:hover:scale-100"
            )}
          >
            <span className="relative z-10">{TESTIMONIALS_COPY.ctaButton}</span>
          </button>
        </motion.div>
      </Container>
    </section>
  );
}
