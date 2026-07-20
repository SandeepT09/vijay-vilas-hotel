"use client";

import { useMemo, useState } from "react";
import { rooms, type Room } from "@/lib/rooms";
import { useReservationModal } from "@/components/layout/ReservationContext";
import { cn, formatCurrency } from "@/lib/utils";

type RoomComparisonProps = {
  className?: string;
};

/**
 * Desktop-only elegant room comparison table.
 */
export function RoomComparison({ className }: RoomComparisonProps) {
  const { openReserve } = useReservationModal();
  const [selected, setSelected] = useState<number[]>(() =>
    rooms.slice(0, 3).map((r) => r.id)
  );

  const compared: Room[] = useMemo(
    () => rooms.filter((r) => selected.includes(r.id)),
    [selected]
  );

  const toggle = (id: number) => {
    setSelected((prev) => {
      if (prev.includes(id)) {
        if (prev.length <= 2) return prev;
        return prev.filter((x) => x !== id);
      }
      if (prev.length >= 3) return [...prev.slice(1), id];
      return [...prev, id];
    });
  };

  return (
    <div
      className={cn(
        "hidden rounded-2xl border border-border bg-white/90 p-6 shadow-soft laptop:block",
        className
      )}
    >
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-caption text-gold-accent">Compare Rooms</p>
          <h3 className="mt-2 font-display text-h3 text-dark">
            Find your ideal stay
          </h3>
        </div>
        <div className="flex flex-wrap gap-2">
          {rooms.map((room) => {
            const active = selected.includes(room.id);
            return (
              <button
                key={room.id}
                type="button"
                aria-pressed={active}
                onClick={() => toggle(room.id)}
                className={cn(
                  "rounded-full border px-3 py-1.5 font-sans text-[0.7rem] font-medium transition-colors",
                  active
                    ? "border-gold bg-gold/15 text-gold-accent"
                    : "border-border text-muted-foreground hover:border-gold/30"
                )}
              >
                {room.name}
              </button>
            );
          })}
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[640px] border-collapse text-left">
          <thead>
            <tr className="border-b border-border">
              <th className="py-3 pr-4 font-sans text-caption normal-case tracking-normal text-muted-foreground">
                Detail
              </th>
              {compared.map((room) => (
                <th
                  key={room.id}
                  className="px-3 py-3 font-display text-title text-dark"
                >
                  {room.name}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="font-sans text-small">
            {(
              [
                ["Occupancy", (r: Room) => r.occupancy],
                ["Size", (r: Room) => r.size],
                ["Beds", (r: Room) => r.beds],
                ["View", (r: Room) => r.view],
                ["From", (r: Room) => formatCurrency(r.priceFrom)],
              ] as const
            ).map(([label, getter]) => (
              <tr key={label} className="border-b border-border/70">
                <th
                  scope="row"
                  className="py-3 pr-4 font-medium text-muted-foreground"
                >
                  {label}
                </th>
                {compared.map((room) => (
                  <td key={room.id} className="px-3 py-3 text-foreground">
                    {getter(room)}
                  </td>
                ))}
              </tr>
            ))}
            <tr>
              <th scope="row" className="py-4 pr-4" />
              {compared.map((room) => (
                <td key={room.id} className="px-3 py-4">
                  <button
                    type="button"
                    onClick={() => openReserve({ roomType: room.slug })}
                    className="rounded-xl border border-gold/40 px-4 py-2 font-sans text-[0.7rem] font-semibold uppercase tracking-wider text-gold-accent transition-colors hover:bg-gold/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
                  >
                    Reserve
                  </button>
                </td>
              ))}
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}
