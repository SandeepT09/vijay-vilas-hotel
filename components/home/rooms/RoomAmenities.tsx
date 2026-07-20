"use client";

import {
  AirVent,
  Building2,
  ConciergeBell,
  ArrowUpDown,
  ParkingSquare,
  Tv,
  UtensilsCrossed,
  Wifi,
  Zap,
  type LucideIcon,
} from "lucide-react";
import {
  ROOM_AMENITY_LABELS,
  type RoomAmenityId,
} from "@/lib/rooms";
import { cn } from "@/lib/utils";

const iconMap: Record<RoomAmenityId, LucideIcon> = {
  wifi: Wifi,
  ac: AirVent,
  tv: Tv,
  "room-service": ConciergeBell,
  breakfast: UtensilsCrossed,
  parking: ParkingSquare,
  reception: ConciergeBell,
  power: Zap,
  elevator: ArrowUpDown,
  restaurant: UtensilsCrossed,
};

type RoomAmenitiesProps = {
  amenities: RoomAmenityId[];
  className?: string;
};

/**
 * Premium amenity icon row for a room.
 */
export function RoomAmenities({ amenities, className }: RoomAmenitiesProps) {
  return (
    <ul
      className={cn(
        "flex flex-wrap gap-2",
        className
      )}
      aria-label="Room amenities"
    >
      {amenities.map((id) => {
        const Icon = iconMap[id] ?? Building2;
        return (
          <li
            key={id}
            className="inline-flex items-center gap-1.5 rounded-full border border-border bg-white/70 px-3 py-1.5 font-sans text-[0.7rem] text-muted-foreground shadow-soft"
          >
            <Icon className="size-3.5 text-gold-accent" aria-hidden />
            {ROOM_AMENITY_LABELS[id]}
          </li>
        );
      })}
    </ul>
  );
}
