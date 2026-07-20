"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { Room } from "@/lib/rooms";
import { RoomCarousel } from "@/components/home/rooms/RoomCarousel";
import { RoomAmenities } from "@/components/home/rooms/RoomAmenities";
import { RoomFeatures } from "@/components/home/rooms/RoomFeatures";
import { RoomCTA } from "@/components/home/rooms/RoomCTA";
import { RoomAccordion } from "@/components/home/rooms/RoomAccordion";
import { luxuryEase } from "@/lib/motion";
import { cn } from "@/lib/utils";

type RoomCardProps = {
  room: Room;
  index: number;
  onHover?: (room: Room | null) => void;
};

/**
 * Featured room showcase — alternating image / content layout.
 */
export function RoomCard({ room, index, onHover }: RoomCardProps) {
  const reduceMotion = useReducedMotion();
  const reverse = index % 2 === 1;

  return (
    <motion.article
      id={`room-${room.slug}`}
      aria-labelledby={`room-title-${room.id}`}
      className="relative scroll-mt-28"
      onMouseEnter={() => onHover?.(room)}
      onMouseLeave={() => onHover?.(null)}
      initial={reduceMotion ? false : { opacity: 0, y: 36 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-10%" }}
      transition={{ duration: 0.8, ease: luxuryEase }}
    >
      <div
        className={cn(
          "grid items-center gap-8 laptop:grid-cols-12 laptop:gap-10",
          reverse && "laptop:[&>*:first-child]:order-2"
        )}
      >
        {/* Image */}
        <div className="laptop:col-span-7">
          <RoomCarousel images={room.images} roomName={room.name} />
        </div>

        {/* Content */}
        <div className="laptop:col-span-5">
          <div className="rounded-2xl border border-border/60 bg-white/80 p-6 shadow-soft backdrop-blur-sm tablet:p-8 hover-glass-reflection">
            {room.tag ? (
              <span className="inline-flex rounded-full border border-gold/30 bg-gold/10 px-3 py-1 text-caption text-gold-accent">
                {room.tag}
              </span>
            ) : null}

            <h3
              id={`room-title-${room.id}`}
              className="mt-4 font-display text-h2 text-dark"
            >
              {room.name}
            </h3>

            <p className="mt-2 font-sans text-small font-semibold tracking-wide text-gold-accent">
              {room.priceLabel}
            </p>

            <p className="mt-4 font-sans text-body leading-relaxed text-muted-foreground">
              {room.story}
            </p>

            <ul className="mt-5 flex flex-wrap gap-x-4 gap-y-2 font-sans text-small text-foreground/80">
              <li>{room.occupancy}</li>
              <li aria-hidden className="text-gold/50">
                ·
              </li>
              <li>{room.beds}</li>
              <li aria-hidden className="text-gold/50">
                ·
              </li>
              <li>{room.size}</li>
              <li aria-hidden className="text-gold/50">
                ·
              </li>
              <li>{room.view}</li>
            </ul>

            <div className="mt-5">
              <RoomFeatures features={room.features} />
            </div>

            <div className="mt-4">
              <RoomAmenities amenities={room.amenities.slice(0, 6)} />
            </div>

            <div className="mt-6">
              <RoomAccordion room={room} />
            </div>

            <div className="mt-6">
              <RoomCTA room={room} />
            </div>
          </div>
        </div>
      </div>
    </motion.article>
  );
}
