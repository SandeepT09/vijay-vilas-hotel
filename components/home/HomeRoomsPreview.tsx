"use client";

import Link from "next/link";
import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Container } from "@/components/common/Container";
import { RoomCard } from "@/components/home/rooms/RoomCard";
import { rooms, type Room } from "@/lib/rooms";
import { luxuryEase } from "@/lib/motion";
import { cn } from "@/lib/utils";

/** Featured subset for homepage conversion */
const FEATURED_SLUGS = ["luxury", "family-suite"] as const;

/**
 * Homepage Featured Rooms — two rooms, no comparison table.
 * Full catalogue: /rooms
 */
export function HomeRoomsPreview() {
  const reduceMotion = useReducedMotion();
  const [hovered, setHovered] = useState<Room | null>(null);
  const featured = rooms.filter((r) =>
    FEATURED_SLUGS.includes(r.slug as (typeof FEATURED_SLUGS)[number])
  );

  return (
    <section
      id="rooms"
      aria-labelledby="rooms-heading"
      className="relative scroll-mt-24 overflow-hidden"
    >
      <div aria-hidden className="absolute inset-0 bg-[#F8F7F4]" />
      <div
        aria-hidden
        className={cn(
          "pointer-events-none absolute -right-32 top-40 size-[28rem] rounded-full blur-3xl transition-opacity duration-700",
          hovered ? "bg-gold/20 opacity-100" : "bg-gold/10 opacity-70"
        )}
      />

      <Container className="relative py-14 tablet:py-20 laptop:py-24">
        <motion.header
          className="mx-auto mb-12 max-w-2xl text-center laptop:mb-14"
          initial={reduceMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10%" }}
          transition={{ duration: 0.7, ease: luxuryEase }}
        >
          <p className="text-caption text-gold-accent">
            <span className="mr-3 inline-block h-px w-8 translate-y-[-0.2em] bg-gold align-middle" />
            Featured Rooms
            <span className="ml-3 inline-block h-px w-8 translate-y-[-0.2em] bg-gold align-middle" />
          </p>
          <h2
            id="rooms-heading"
            className="mt-4 font-display text-h1 text-dark text-balance"
          >
            Find the Perfect Stay
          </h2>
          <p className="mx-auto mt-4 max-w-xl font-sans text-body leading-relaxed text-muted-foreground">
            Elegant spaces designed for rest, celebration and return visits.
          </p>
        </motion.header>

        <div className="flex flex-col gap-14 tablet:gap-16 laptop:gap-20">
          {featured.map((room, index) => (
            <RoomCard
              key={room.id}
              room={room}
              index={index}
              onHover={setHovered}
            />
          ))}
        </div>

        <div className="mt-12 text-center">
          <Link
            href="/rooms"
            className="inline-flex h-12 items-center justify-center rounded-2xl border border-gold/35 bg-gold/10 px-6 font-sans text-small font-semibold text-dark transition hover:bg-gold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
          >
            View All Rooms
          </Link>
        </div>
      </Container>
    </section>
  );
}
