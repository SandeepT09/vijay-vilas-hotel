"use client";

import { useCallback, useMemo, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Container } from "@/components/common/Container";
import { AmenityImage } from "@/components/home/amenities/AmenityImage";
import { AmenityQuote } from "@/components/home/amenities/AmenityQuote";
import { AmenitiesTabs } from "@/components/home/amenities/AmenitiesTabs";
import { AmenitiesGrid } from "@/components/home/amenities/AmenitiesGrid";
import { AmenitiesHero } from "@/components/home/amenities/AmenitiesHero";
import { AmenitiesStats } from "@/components/home/amenities/AmenitiesStats";
import {
  amenities,
  filterAmenities,
  type Amenity,
  type AmenityCategory,
} from "@/lib/amenities";
import { luxuryEase } from "@/lib/motion";
import { cn } from "@/lib/utils";

/**
 * Signature Amenities — immersive interactive hospitality experience.
 */
export function Amenities() {
  const reduceMotion = useReducedMotion();
  const [category, setCategory] = useState<AmenityCategory>("All");
  const filtered = useMemo(
    () => filterAmenities(amenities, category),
    [category]
  );
  const [active, setActive] = useState<Amenity>(amenities[0]);

  const onFilter = useCallback((next: AmenityCategory) => {
    setCategory(next);
    const list = filterAmenities(amenities, next);
    if (list[0]) setActive(list[0]);
  }, []);

  const onSelect = useCallback((amenity: Amenity) => {
    setActive(amenity);
  }, []);

  return (
    <section
      id="amenities"
      aria-labelledby="amenities-heading"
      className="relative scroll-mt-24 overflow-hidden"
    >
      {/* Atmosphere */}
      <div aria-hidden className="absolute inset-0 bg-[#F8F7F4]" />
      <div
        aria-hidden
        className={cn(
          "pointer-events-none absolute -right-40 top-20 size-[40rem] rounded-full blur-3xl transition-opacity duration-700",
          "bg-gold/15"
        )}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -left-32 bottom-40 size-[28rem] rounded-full bg-gold-accent/8 blur-3xl"
      />

      <Container className="relative py-20 tablet:py-28 laptop:py-32">
        {/* Header */}
        <motion.header
          className="mx-auto mb-12 max-w-3xl text-center laptop:mb-16"
          initial={reduceMotion ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10%" }}
          transition={{ duration: 0.75, ease: luxuryEase }}
        >
          <p className="text-caption text-gold-accent">
            <span className="mr-3 inline-block h-px w-8 translate-y-[-0.2em] bg-gold align-middle" />
            Luxury Amenities
            <span className="ml-3 inline-block h-px w-8 translate-y-[-0.2em] bg-gold align-middle" />
          </p>
          <h2
            id="amenities-heading"
            className="mt-5 font-display text-h1 text-dark text-balance"
          >
            Everything You Need for a Perfect Stay
          </h2>
          <p className="mx-auto mt-5 max-w-2xl font-sans text-body-lg leading-relaxed text-muted-foreground">
            Every detail at Vijay Vilas has been thoughtfully designed to provide
            comfort, convenience and unforgettable hospitality.
          </p>
        </motion.header>

        {/* Filters */}
        <motion.div
          className="mb-8 flex justify-center laptop:mb-10"
          initial={reduceMotion ? false : { opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, ease: luxuryEase }}
        >
          <AmenitiesTabs active={category} onChange={onFilter} />
        </motion.div>

        {/* Interactive stage */}
        <div className="grid items-start gap-10 laptop:grid-cols-12 laptop:gap-12">
          {/* Left — feature image */}
          <div className="relative laptop:col-span-5 desktop:col-span-5">
            <AmenityImage amenity={active} />
            <AmenityQuote />
          </div>

          {/* Right — hero copy + cards */}
          <div className="laptop:col-span-7 desktop:col-span-7 laptop:pt-2">
            <AmenitiesHero amenity={active} className="mb-6 hidden laptop:block" />
            <AmenitiesGrid
              items={filtered}
              activeId={active.id}
              onSelect={onSelect}
            />
          </div>
        </div>
      </Container>

      <AmenitiesStats />
    </section>
  );
}
