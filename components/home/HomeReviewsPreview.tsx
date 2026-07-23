"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { Container } from "@/components/common/Container";
import { FeaturedReview } from "@/components/home/testimonials/FeaturedReview";
import { GoogleReviewSummary } from "@/components/home/testimonials/GoogleReviewSummary";
import {
  TESTIMONIALS_COPY,
  getFeaturedTestimonial,
  testimonials,
} from "@/data/testimonials";
import { luxuryEase } from "@/lib/motion";

/**
 * Homepage Guest Reviews — featured story + rating summary.
 * Full trust experience: /testimonials
 */
export function HomeReviewsPreview() {
  const reduceMotion = useReducedMotion();
  const featured = getFeaturedTestimonial(testimonials);

  return (
    <section
      id="testimonials"
      aria-labelledby="testimonials-heading"
      className="relative scroll-mt-24 overflow-hidden"
    >
      <div aria-hidden className="absolute inset-0 bg-[#F8F7F4]" />
      <div
        aria-hidden
        className="pointer-events-none absolute -right-40 top-20 size-[28rem] rounded-full bg-gold/12 blur-3xl"
      />

      <Container className="relative py-14 tablet:py-20 laptop:py-24">
        <motion.header
          className="mx-auto mb-10 max-w-2xl text-center laptop:mb-12"
          initial={reduceMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10%" }}
          transition={{ duration: 0.7, ease: luxuryEase }}
        >
          <p className="text-caption text-gold-accent">
            <span className="mr-3 inline-block h-px w-8 translate-y-[-0.2em] bg-gold align-middle" />
            {TESTIMONIALS_COPY.eyebrow}
            <span className="ml-3 inline-block h-px w-8 translate-y-[-0.2em] bg-gold align-middle" />
          </p>
          <h2
            id="testimonials-heading"
            className="mt-4 font-display text-h1 text-dark text-balance"
          >
            {TESTIMONIALS_COPY.headline}
          </h2>
          <p className="mx-auto mt-4 max-w-xl font-sans text-body leading-relaxed text-muted-foreground">
            {TESTIMONIALS_COPY.subheading}
          </p>
        </motion.header>

        <div className="mx-auto mb-8 max-w-3xl">
          <GoogleReviewSummary />
        </div>

        {featured ? <FeaturedReview review={featured} /> : null}

        <div className="mt-10 text-center">
          <Link
            href="/testimonials"
            className="inline-flex items-center font-sans text-small font-semibold text-gold-accent transition hover:text-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
          >
            Read More Guest Stories
            <span aria-hidden className="ml-2">
              →
            </span>
          </Link>
        </div>
      </Container>
    </section>
  );
}
