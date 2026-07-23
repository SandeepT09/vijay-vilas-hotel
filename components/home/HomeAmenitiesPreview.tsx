"use client";

import Link from "next/link";
import { useCallback, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Container } from "@/components/common/Container";
import { AmenityImage } from "@/components/home/amenities/AmenityImage";
import { AmenitiesGrid } from "@/components/home/amenities/AmenitiesGrid";
import { AmenitiesHero } from "@/components/home/amenities/AmenitiesHero";
import { amenities, type Amenity } from "@/lib/amenities";
import { luxuryEase } from "@/lib/motion";

/** Homepage-focused amenity subset */
const PREVIEW_IDS = [1, 2, 3, 5, 6, 11];

/**
 * Homepage Premium Amenities — interactive core without stats/filters.
 * Full catalogue: /amenities
 */
export function HomeAmenitiesPreview() {
  const reduceMotion = useReducedMotion();
  const preview = amenities.filter((a) => PREVIEW_IDS.includes(a.id));
  const [active, setActive] = useState<Amenity>(preview[0] ?? amenities[0]);

  const onSelect = useCallback((amenity: Amenity) => {
    setActive(amenity);
  }, []);

  return (
    <section
      id="amenities"
      aria-labelledby="amenities-heading"
      className="relative scroll-mt-24 overflow-hidden"
    >
      <div aria-hidden className="absolute inset-0 bg-[#F8F7F4]" />
      <div
        aria-hidden
        className="pointer-events-none absolute -right-40 top-20 size-[32rem] rounded-full bg-gold/12 blur-3xl"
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
            Premium Amenities
            <span className="ml-3 inline-block h-px w-8 translate-y-[-0.2em] bg-gold align-middle" />
          </p>
          <h2
            id="amenities-heading"
            className="mt-4 font-display text-h1 text-dark text-balance"
          >
            Comfort in Every Detail
          </h2>
          <p className="mx-auto mt-4 max-w-xl font-sans text-body leading-relaxed text-muted-foreground">
            Thoughtfully curated comforts for rest, celebration and ease.
          </p>
        </motion.header>

        <div className="grid items-start gap-8 laptop:grid-cols-12 laptop:gap-10">
          <div className="relative laptop:col-span-5">
            <AmenityImage amenity={active} />
          </div>
          <div className="laptop:col-span-7 laptop:pt-1">
            <AmenitiesHero amenity={active} className="mb-5 hidden laptop:block" />
            <AmenitiesGrid
              items={preview}
              activeId={active.id}
              onSelect={onSelect}
            />
          </div>
        </div>

        <div className="mt-10 text-center">
          <Link
            href="/amenities"
            className="inline-flex items-center font-sans text-small font-semibold text-gold-accent transition hover:text-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
          >
            Explore All Amenities
            <span aria-hidden className="ml-2">
              →
            </span>
          </Link>
        </div>
      </Container>
    </section>
  );
}
