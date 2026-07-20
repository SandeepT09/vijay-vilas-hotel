"use client";

import dynamic from "next/dynamic";
import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Container } from "@/components/common/Container";
import { RoomCard } from "@/components/home/rooms/RoomCard";
import { rooms, type Room } from "@/lib/rooms";
import { luxuryEase } from "@/lib/motion";
import { cn } from "@/lib/utils";

const RoomComparison = dynamic(
  () =>
    import("@/components/home/rooms/RoomComparison").then(
      (m) => m.RoomComparison
    ),
  { ssr: false, loading: () => null }
);

/**
 * Luxury Rooms showcase — cinematic property presentation.
 */
export function Rooms() {
  const reduceMotion = useReducedMotion();
  const [hovered, setHovered] = useState<Room | null>(null);

  return (
    <section
      id="rooms"
      aria-labelledby="rooms-heading"
      className="relative scroll-mt-24 overflow-hidden"
    >
      {/* Ambient glow — shifts subtly with hover */}
      <div
        aria-hidden
        className={cn(
          "pointer-events-none absolute inset-0 transition-colors duration-700",
          "bg-[#F8F7F4]"
        )}
      />
      <div
        aria-hidden
        className={cn(
          "pointer-events-none absolute -right-32 top-40 size-[36rem] rounded-full blur-3xl transition-opacity duration-700",
          hovered ? "bg-gold/20 opacity-100" : "bg-gold/10 opacity-70"
        )}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -left-24 bottom-20 size-[28rem] rounded-full bg-gold-accent/8 blur-3xl"
      />

      <Container className="relative py-20 tablet:py-28 laptop:py-32">
        {/* Header */}
        <motion.header
          className="mx-auto mb-16 max-w-3xl text-center laptop:mb-20"
          initial={reduceMotion ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10%" }}
          transition={{ duration: 0.75, ease: luxuryEase }}
        >
          <p className="text-caption text-gold-accent">
            <span className="mr-3 inline-block h-px w-8 translate-y-[-0.2em] bg-gold align-middle" />
            Luxury Accommodation
            <span className="ml-3 inline-block h-px w-8 translate-y-[-0.2em] bg-gold align-middle" />
          </p>
          <h2
            id="rooms-heading"
            className="mt-5 font-display text-h1 text-dark text-balance"
          >
            Find the Perfect Stay
          </h2>
          <motion.p
            className="mx-auto mt-5 max-w-2xl font-sans text-body-lg leading-relaxed text-muted-foreground"
            initial={reduceMotion ? false : { opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.12, duration: 0.7, ease: luxuryEase }}
          >
            Thoughtfully designed spaces where contemporary elegance, modern
            comfort and personalized hospitality come together to create
            unforgettable experiences.
          </motion.p>
        </motion.header>

        {/* Room showcases */}
        <div className="flex flex-col gap-20 tablet:gap-24 laptop:gap-32">
          {rooms.map((room, index) => (
            <RoomCard
              key={room.id}
              room={room}
              index={index}
              onHover={setHovered}
            />
          ))}
        </div>

        {/* Comparison */}
        <div className="mt-20 laptop:mt-28">
          <RoomComparison />
        </div>
      </Container>
    </section>
  );
}
