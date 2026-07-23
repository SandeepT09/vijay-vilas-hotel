"use client";

import dynamic from "next/dynamic";
import { motion, useReducedMotion } from "framer-motion";
import { Container } from "@/components/common/Container";
import { ConciergeCard } from "@/components/home/contact/ConciergeCard";
import { ContactCards } from "@/components/home/contact/ContactCards";
import { InquiryForm } from "@/components/home/contact/InquiryForm";
import { ContactCTA } from "@/components/home/contact/ContactCTA";
import { CONTACT_COPY } from "@/data/contact";
import { luxuryEase } from "@/lib/motion";

const MapSection = dynamic(
  () =>
    import("@/components/home/contact/MapSection").then((m) => m.MapSection),
  {
    ssr: false,
    loading: () => (
      <div
        className="min-h-[280px] animate-pulse rounded-2xl bg-muted/60 laptop:min-h-[420px]"
        aria-hidden
      />
    ),
  }
);

/**
 * Homepage Contact & Reservation — conversion-focused, no FAQ stack.
 * Full concierge experience remains at /contact if expanded later.
 */
export function HomeContactPreview() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="relative scroll-mt-24 overflow-hidden"
    >
      <div aria-hidden className="absolute inset-0 bg-[#F8F7F4]" />
      <div
        aria-hidden
        className="pointer-events-none absolute -right-40 top-24 size-[32rem] rounded-full bg-gold/12 blur-3xl"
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
            {CONTACT_COPY.eyebrow}
            <span className="ml-3 inline-block h-px w-8 translate-y-[-0.2em] bg-gold align-middle" />
          </p>
          <h2
            id="contact-heading"
            className="mt-4 font-display text-h1 text-dark text-balance"
          >
            {CONTACT_COPY.headline}
          </h2>
          <p className="mx-auto mt-4 max-w-xl font-sans text-body leading-relaxed text-muted-foreground">
            Plan your stay, celebration or dining experience—our team is ready to assist.
          </p>
        </motion.header>

        <div className="grid items-start gap-8 laptop:grid-cols-12 laptop:gap-10">
          <div className="space-y-6 laptop:col-span-5">
            <ConciergeCard />
            <ContactCards />
          </div>
          <div className="laptop:col-span-7">
            <MapSection />
          </div>
        </div>

        <div className="mt-12 laptop:mt-14">
          <InquiryForm />
        </div>

        <div className="mt-12 laptop:mt-14">
          <ContactCTA />
        </div>
      </Container>
    </section>
  );
}
