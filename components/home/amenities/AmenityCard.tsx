"use client";

import {
  BedDouble,
  Briefcase,
  Car,
  ConciergeBell,
  Heart,
  PartyPopper,
  Plane,
  Sparkles,
  Users,
  UtensilsCrossed,
  Wifi,
  Zap,
  type LucideIcon,
} from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import type { Amenity, AmenityIconId } from "@/lib/amenities";
import { luxuryEase } from "@/lib/motion";
import { cn } from "@/lib/utils";

const iconMap: Record<AmenityIconId, LucideIcon> = {
  bed: BedDouble,
  dining: UtensilsCrossed,
  banquet: PartyPopper,
  wifi: Wifi,
  parking: Car,
  reception: ConciergeBell,
  "room-service": ConciergeBell,
  power: Zap,
  airport: Plane,
  business: Briefcase,
  wedding: Heart,
  family: Users,
};

type AmenityCardProps = {
  amenity: Amenity;
  active: boolean;
  onSelect: () => void;
  index?: number;
};

/**
 * Premium glass amenity card — keyboard accessible, selected glow.
 */
export function AmenityCard({
  amenity,
  active,
  onSelect,
  index = 0,
}: AmenityCardProps) {
  const reduceMotion = useReducedMotion();
  const Icon = iconMap[amenity.icon] ?? Sparkles;

  return (
    <motion.button
      type="button"
      onClick={onSelect}
      onFocus={onSelect}
      onMouseEnter={onSelect}
      aria-pressed={active}
      aria-label={`${amenity.title} — ${amenity.category}`}
      initial={reduceMotion ? false : { opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-6%" }}
      transition={{
        duration: 0.5,
        delay: Math.min(index * 0.04, 0.35),
        ease: luxuryEase,
      }}
      className={cn(
        "group relative w-full rounded-2xl border p-4 text-left shadow-soft backdrop-blur-md",
        "transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2",
        "hover-glass-reflection",
        active
          ? "border-gold bg-gold/10 shadow-gold -translate-y-0.5"
          : "border-border/70 bg-white/70 hover:border-gold/35 hover:bg-white hover:-translate-y-0.5 hover:shadow-medium"
      )}
    >
      {active && (
        <span
          aria-hidden
          className="absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-gold to-transparent"
        />
      )}

      <div className="flex items-start gap-3">
        <span
          className={cn(
            "flex size-11 shrink-0 items-center justify-center rounded-2xl transition-colors",
            active
              ? "bg-gold text-dark shadow-gold"
              : "bg-gold/12 text-gold-accent group-hover:bg-gold/20"
          )}
        >
          <Icon className="size-5" aria-hidden />
        </span>

        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="font-display text-title text-dark">{amenity.title}</h3>
            <span className="rounded-full border border-gold/20 bg-gold/8 px-2 py-0.5 text-caption text-gold-accent">
              {amenity.category}
            </span>
          </div>
          <p className="mt-2 line-clamp-2 font-sans text-small leading-relaxed text-muted-foreground">
            {amenity.description}
          </p>
        </div>
      </div>
    </motion.button>
  );
}
