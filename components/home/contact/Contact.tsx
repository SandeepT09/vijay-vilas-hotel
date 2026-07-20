"use client";

import dynamic from "next/dynamic";
import { motion, useReducedMotion } from "framer-motion";
import { Container } from "@/components/common/Container";
import { ConciergeCard } from "@/components/home/contact/ConciergeCard";
import { ContactCards } from "@/components/home/contact/ContactCards";
import { InquiryForm } from "@/components/home/contact/InquiryForm";
import { QuickInfo } from "@/components/home/contact/QuickInfo";
import { FAQPreview } from "@/components/home/contact/FAQPreview";
import { EmergencyCard } from "@/components/home/contact/EmergencyCard";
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
        className="min-h-[320px] animate-pulse rounded-2xl bg-muted/60 laptop:min-h-[560px]"
        aria-hidden
      />
    ),
  }
);

/**
 * Luxury Concierge & Contact Experience.
 */
export function Contact() {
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
        className="pointer-events-none absolute inset-0 opacity-[0.35]"
        style={{
          backgroundImage:
            "radial-gradient(circle at 15% 20%, rgba(201,162,39,0.12), transparent 35%), radial-gradient(circle at 85% 70%, rgba(201,162,39,0.1), transparent 40%), repeating-linear-gradient(0deg, transparent, transparent 28px, rgba(0,0,0,0.015) 29px), repeating-linear-gradient(90deg, transparent, transparent 28px, rgba(0,0,0,0.015) 29px)",
        }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -right-40 top-24 size-[36rem] rounded-full bg-gold/12 blur-3xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -left-32 bottom-40 size-[28rem] rounded-full bg-gold-accent/8 blur-3xl"
      />

      <Container className="relative py-20 tablet:py-28 laptop:py-32">
        <motion.header
          className="mx-auto mb-12 max-w-3xl text-center laptop:mb-16"
          initial={reduceMotion ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10%" }}
          transition={{ duration: 0.75, ease: luxuryEase }}
        >
          <p className="text-caption text-gold-accent">
            <span className="mr-3 inline-block h-px w-8 translate-y-[-0.2em] bg-gold align-middle" />
            {CONTACT_COPY.eyebrow}
            <span className="ml-3 inline-block h-px w-8 translate-y-[-0.2em] bg-gold align-middle" />
          </p>
          <h2
            id="contact-heading"
            className="mt-5 font-display text-h1 text-dark text-balance"
          >
            {CONTACT_COPY.headline}
          </h2>
          <p className="mx-auto mt-5 max-w-2xl font-sans text-body-lg leading-relaxed text-muted-foreground">
            {CONTACT_COPY.subheading}
          </p>
        </motion.header>

        {/* Desktop: content left / map right */}
        <div className="grid items-start gap-10 laptop:grid-cols-12 laptop:gap-12">
          <div className="space-y-8 laptop:col-span-5">
            <ConciergeCard />
            <ContactCards />
            <EmergencyCard />
          </div>
          <div className="laptop:col-span-7">
            <MapSection />
          </div>
        </div>

        <div className="mt-16 laptop:mt-20">
          <QuickInfo />
        </div>

        <div className="mt-16 grid gap-10 laptop:mt-20 laptop:grid-cols-12 laptop:gap-12">
          <div className="laptop:col-span-7">
            <InquiryForm />
          </div>
          <div className="laptop:col-span-5">
            <FAQPreview />
          </div>
        </div>

        <div className="mt-16 laptop:mt-20">
          <ContactCTA />
        </div>
      </Container>
    </section>
  );
}
