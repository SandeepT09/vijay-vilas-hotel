"use client";

import { useState } from "react";
import {
  Bus,
  Building2,
  Compass,
  Cross,
  Fuel,
  MapPin as MapPinIcon,
  Plane,
  Train,
  UtensilsCrossed,
  type LucideIcon,
} from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { DESTINATION_COPY, mapPins, type MapPin } from "@/data/destination";
import { luxuryEase } from "@/lib/motion";
import { cn } from "@/lib/utils";

const pinIcons: Record<MapPin["type"], LucideIcon> = {
  hotel: Building2,
  attraction: Compass,
  restaurant: UtensilsCrossed,
  rail: Train,
  bus: Bus,
  medical: Cross,
  fuel: Fuel,
  airport: Plane,
};

type DestinationMapProps = {
  className?: string;
};

/**
 * Elegant interactive map placeholder — future Google Maps ready.
 */
export function DestinationMap({ className }: DestinationMapProps) {
  const reduceMotion = useReducedMotion();
  const [activeId, setActiveId] = useState("hotel");
  const active = mapPins.find((p) => p.id === activeId) ?? mapPins[0];

  return (
    <motion.div
      className={cn("relative", className)}
      initial={reduceMotion ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-10%" }}
      transition={{ duration: 0.75, ease: luxuryEase }}
    >
      <header className="mb-8 max-w-2xl">
        <p className="text-caption text-gold-accent">Explore Nearby</p>
        <h3 className="mt-3 font-display text-h2 text-dark text-balance">
          Your Luxury Base on the Map
        </h3>
        <p className="mt-3 font-sans text-body text-muted-foreground">
          {DESTINATION_COPY.hotelAddress.join(", ")}
        </p>
      </header>

      <div
        className="relative overflow-hidden rounded-2xl border border-gold/20 bg-[#EDE8DC] shadow-large"
        data-maps-api-ready="true"
        role="application"
        aria-label="Interactive destination map placeholder"
      >
        {/* Soft map texture */}
        <div
          aria-hidden
          className="absolute inset-0 opacity-40"
          style={{
            backgroundImage:
              "radial-gradient(circle at 20% 30%, rgba(201,162,39,0.15), transparent 40%), radial-gradient(circle at 80% 70%, rgba(201,162,39,0.12), transparent 45%), repeating-linear-gradient(0deg, transparent, transparent 24px, rgba(0,0,0,0.03) 25px), repeating-linear-gradient(90deg, transparent, transparent 24px, rgba(0,0,0,0.03) 25px)",
          }}
        />

        {/* Decorative compass */}
        <div
          aria-hidden
          className="absolute right-4 top-4 flex size-14 items-center justify-center rounded-full border border-gold/30 bg-white/70 text-gold-accent shadow-soft backdrop-blur-md tablet:right-6 tablet:top-6 tablet:size-16"
        >
          <Compass className="size-7" />
        </div>

        <div className="relative aspect-[16/11] min-h-[280px] tablet:min-h-[380px] laptop:min-h-[440px]">
          {mapPins.map((pin) => {
            const Icon = pinIcons[pin.type];
            const selected = pin.id === activeId;
            return (
              <button
                key={pin.id}
                type="button"
                aria-label={`${pin.label} — ${pin.type}`}
                aria-pressed={selected}
                onClick={() => setActiveId(pin.id)}
                onFocus={() => setActiveId(pin.id)}
                className={cn(
                  "absolute z-10 flex -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border shadow-medium transition-all duration-300",
                  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2",
                  selected
                    ? "size-11 border-gold bg-gold text-dark shadow-gold scale-110"
                    : "size-9 border-white/80 bg-white/90 text-gold-accent hover:scale-105 hover:border-gold/50"
                )}
                style={{ left: `${pin.x}%`, top: `${pin.y}%` }}
              >
                <Icon className="size-4" aria-hidden />
              </button>
            );
          })}

          {/* Hotel pulse ring */}
          <span
            aria-hidden
            className="pointer-events-none absolute size-16 -translate-x-1/2 -translate-y-1/2 rounded-full border border-gold/40 animate-pulse"
            style={{ left: "48%", top: "52%" }}
          />
        </div>

        <div className="relative border-t border-gold/15 bg-white/75 px-5 py-4 backdrop-blur-md">
          <AnimatePresence mode="wait">
            <motion.div
              key={active.id}
              initial={reduceMotion ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.35, ease: luxuryEase }}
              className="flex flex-wrap items-center gap-3"
            >
              <MapPinIcon className="size-4 text-gold-accent" aria-hidden />
              <p className="font-display text-title text-dark">{active.label}</p>
              <span className="rounded-full border border-gold/20 bg-gold/8 px-2.5 py-0.5 text-caption text-gold-accent capitalize">
                {active.type}
              </span>
            </motion.div>
          </AnimatePresence>
          <p className="mt-2 font-sans text-small text-muted-foreground">
            Interactive placeholder — connect Google Maps when ready.
          </p>
        </div>
      </div>

      {/* Legend */}
      <ul
        className="mt-5 flex flex-wrap gap-3"
        role="list"
        aria-label="Map legend"
      >
        {Array.from(new Set(mapPins.map((p) => p.type))).map((type) => {
          const Icon = pinIcons[type];
          return (
            <li
              key={type}
              className="inline-flex items-center gap-2 rounded-full border border-border/60 bg-white/70 px-3 py-1.5 text-caption normal-case tracking-normal text-muted-foreground"
            >
              <Icon className="size-3.5 text-gold-accent" aria-hidden />
              <span className="capitalize">{type}</span>
            </li>
          );
        })}
      </ul>
    </motion.div>
  );
}
