"use client";

import { ROOM_FEATURE_LABELS, type RoomFeatureId } from "@/lib/rooms";
import { cn } from "@/lib/utils";

type RoomFeaturesProps = {
  features: RoomFeatureId[];
  className?: string;
};

/**
 * Elegant feature chips.
 */
export function RoomFeatures({ features, className }: RoomFeaturesProps) {
  return (
    <ul
      className={cn("flex flex-wrap gap-2", className)}
      aria-label="Room features"
    >
      {features.map((id) => (
        <li
          key={id}
          className="rounded-full border border-gold/25 bg-gold/8 px-3 py-1 font-sans text-[0.68rem] font-medium tracking-wide text-gold-accent"
        >
          {ROOM_FEATURE_LABELS[id]}
        </li>
      ))}
    </ul>
  );
}
