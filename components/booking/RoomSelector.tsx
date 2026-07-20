"use client";

import Image from "next/image";
import { Check } from "lucide-react";
import { ROOM_TYPES, type RoomTypeId } from "@/config/hotel";
import { formatCurrency, cn } from "@/lib/utils";

type RoomSelectorProps = {
  value: RoomTypeId | "";
  onChange: (id: RoomTypeId) => void;
  error?: string;
  className?: string;
};

/**
 * Elegant room type cards with selected state.
 */
export function RoomSelector({
  value,
  onChange,
  error,
  className,
}: RoomSelectorProps) {
  return (
    <fieldset className={cn("space-y-3", className)}>
      <legend className="mb-2 font-sans text-small font-medium text-foreground">
        Room type <span className="text-destructive">*</span>
      </legend>
      <div
        className="grid gap-3 tablet:grid-cols-2"
        role="radiogroup"
        aria-label="Select room type"
      >
        {ROOM_TYPES.map((room) => {
          const selected = value === room.id;
          return (
            <button
              key={room.id}
              type="button"
              role="radio"
              aria-checked={selected}
              onClick={() => onChange(room.id)}
              className={cn(
                "group relative overflow-hidden rounded-2xl border text-left shadow-soft transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]",
                "hover:-translate-y-0.5 hover:shadow-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold",
                selected
                  ? "border-gold bg-gold/5 ring-1 ring-gold/40"
                  : "border-border bg-card hover:border-gold/30"
              )}
            >
              <div className="relative aspect-[16/10] overflow-hidden bg-muted">
                <Image
                  src={room.image}
                  alt={room.imageAlt}
                  fill
                  sizes="(max-width: 768px) 100vw, 280px"
                  className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                />
                {selected && (
                  <span className="absolute right-3 top-3 inline-flex size-7 items-center justify-center rounded-full bg-gold text-dark shadow-gold">
                    <Check className="size-3.5" strokeWidth={2.5} aria-hidden />
                  </span>
                )}
              </div>
              <div className="space-y-1.5 p-4">
                <h3 className="font-display text-title text-foreground">
                  {room.name}
                </h3>
                <p className="text-small text-muted-foreground line-clamp-2">
                  {room.description}
                </p>
                <div className="flex items-center justify-between gap-2 pt-1">
                  <span className="text-caption normal-case tracking-normal text-muted-foreground">
                    {room.occupancy}
                  </span>
                  {room.startingPrice > 0 ? (
                    <span className="font-sans text-small font-semibold text-gold-accent">
                      From {formatCurrency(room.startingPrice)}
                    </span>
                  ) : (
                    <span className="font-sans text-small font-semibold text-gold-accent">
                      Custom quote
                    </span>
                  )}
                </div>
              </div>
            </button>
          );
        })}
      </div>
      {error ? (
        <p role="alert" className="text-small text-destructive">
          {error}
        </p>
      ) : null}
    </fieldset>
  );
}
