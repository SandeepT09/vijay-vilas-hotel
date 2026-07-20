"use client";

import dynamic from "next/dynamic";
import { motion, useReducedMotion } from "framer-motion";
import { Container } from "@/components/common/Container";
import { DestinationHero } from "@/components/home/destination/DestinationHero";
import { DestinationCards } from "@/components/home/destination/DestinationCards";
import { Itinerary } from "@/components/home/destination/Itinerary";
import { LocalExperiences } from "@/components/home/destination/LocalExperiences";
import { TravelInfo } from "@/components/home/destination/TravelInfo";
import { WeatherCard } from "@/components/home/destination/WeatherCard";
import { DestinationCTA } from "@/components/home/destination/DestinationCTA";
import { DESTINATION_COPY } from "@/data/destination";
import { luxuryEase } from "@/lib/motion";

const DestinationMap = dynamic(
  () =>
    import("@/components/home/destination/DestinationMap").then(
      (m) => m.DestinationMap
    ),
  {
    ssr: false,
    loading: () => (
      <div
        className="min-h-[320px] animate-pulse rounded-2xl bg-muted/60"
        aria-hidden
      />
    ),
  }
);

/**
 * Discover Kannauj — emotional destination experience.
 */
export function Destination() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="destination"
      aria-labelledby="destination-heading"
      className="relative scroll-mt-24"
    >
      <DestinationHero />

      <div className="relative overflow-hidden bg-[#F8F7F4]">
        <div
          aria-hidden
          className="pointer-events-none absolute -right-40 top-20 size-[36rem] rounded-full bg-gold/12 blur-3xl"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute -left-32 top-[40%] size-[28rem] rounded-full bg-gold-accent/8 blur-3xl"
        />

        <Container className="relative py-20 tablet:py-28 laptop:py-32">
          <h2 id="destination-heading" className="sr-only">
            {DESTINATION_COPY.headline}
          </h2>

          {/* Story */}
          <motion.div
            className="mx-auto mb-16 max-w-3xl text-center laptop:mb-20"
            initial={reduceMotion ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10%" }}
            transition={{ duration: 0.75, ease: luxuryEase }}
          >
            <p className="text-caption text-gold-accent">
              <span className="mr-3 inline-block h-px w-8 translate-y-[-0.2em] bg-gold align-middle" />
              {DESTINATION_COPY.eyebrow}
              <span className="ml-3 inline-block h-px w-8 translate-y-[-0.2em] bg-gold align-middle" />
            </p>
            <div className="mt-8 space-y-5 font-display text-h3 leading-snug text-dark text-balance tablet:text-h2">
              {DESTINATION_COPY.story.map((line) => (
                <p key={line}>{line}</p>
              ))}
            </div>
          </motion.div>

          <div className="mb-20 laptop:mb-28">
            <DestinationMap />
          </div>

          <div className="mb-20 laptop:mb-28">
            <DestinationCards />
          </div>

          <div className="mb-20 laptop:mb-28">
            <Itinerary />
          </div>

          <div className="mb-16 laptop:mb-20">
            <LocalExperiences />
          </div>

          <div className="mb-16 grid gap-8 laptop:mb-20 laptop:grid-cols-12 laptop:gap-10">
            <div className="laptop:col-span-7">
              <TravelInfo />
            </div>
            <div className="flex items-stretch laptop:col-span-5">
              <WeatherCard className="w-full self-center" />
            </div>
          </div>

          <DestinationCTA />
        </Container>
      </div>
    </section>
  );
}
