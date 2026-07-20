"use client";

import { useReservationModal } from "@/components/layout/ReservationContext";
import type { Room } from "@/lib/rooms";
import { cn } from "@/lib/utils";

type RoomCTAProps = {
  room: Room;
  className?: string;
};

/**
 * Reserve CTA — opens booking modal with this room pre-selected.
 */
export function RoomCTA({ room, className }: RoomCTAProps) {
  const { openReserve } = useReservationModal();

  return (
    <button
      type="button"
      onClick={() => openReserve({ roomType: room.slug })}
      aria-haspopup="dialog"
      aria-label={`Reserve ${room.name}`}
      className={cn(
        "group relative inline-flex h-12 items-center justify-center overflow-hidden rounded-2xl px-7",
        "bg-gold font-sans text-button font-semibold text-dark shadow-gold",
        "transition-all duration-300 hover:scale-[1.02] hover:bg-gold-accent hover:text-white",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2",
        "hover-gold-shine motion-reduce:hover:scale-100",
        className
      )}
    >
      <span className="relative z-10">Reserve This Room</span>
    </button>
  );
}
