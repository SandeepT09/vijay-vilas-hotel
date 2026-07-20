"use client";

import { Minus, Plus } from "lucide-react";
import { cn } from "@/lib/utils";

type GuestSelectorProps = {
  adults: number;
  childCount: number;
  rooms: number;
  onAdultsChange: (n: number) => void;
  onChildrenChange: (n: number) => void;
  onRoomsChange: (n: number) => void;
  adultsError?: string;
  roomsError?: string;
  className?: string;
};

function Counter({
  label,
  value,
  min,
  max,
  onChange,
  hint,
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  onChange: (n: number) => void;
  hint?: string;
}) {
  return (
    <div className="flex items-center justify-between gap-4 rounded-2xl border border-border bg-[var(--field-bg)] px-4 py-3 shadow-soft">
      <div>
        <p className="font-sans text-small font-medium text-foreground">{label}</p>
        {hint ? (
          <p className="text-caption normal-case tracking-normal text-muted-foreground">
            {hint}
          </p>
        ) : null}
      </div>
      <div className="flex items-center gap-2">
        <button
          type="button"
          aria-label={`Decrease ${label}`}
          disabled={value <= min}
          onClick={() => onChange(Math.max(min, value - 1))}
          className="inline-flex size-9 items-center justify-center rounded-xl border border-border bg-background text-foreground transition-colors hover:border-gold/40 hover:bg-gold/10 disabled:opacity-40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
        >
          <Minus className="size-3.5" />
        </button>
        <span className="w-8 text-center font-display text-subtitle tabular-nums">
          {value}
        </span>
        <button
          type="button"
          aria-label={`Increase ${label}`}
          disabled={value >= max}
          onClick={() => onChange(Math.min(max, value + 1))}
          className="inline-flex size-9 items-center justify-center rounded-xl border border-border bg-background text-foreground transition-colors hover:border-gold/40 hover:bg-gold/10 disabled:opacity-40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
        >
          <Plus className="size-3.5" />
        </button>
      </div>
    </div>
  );
}

/**
 * Adults / children / rooms steppers.
 */
export function GuestSelector({
  adults,
  childCount,
  rooms,
  onAdultsChange,
  onChildrenChange,
  onRoomsChange,
  adultsError,
  roomsError,
  className,
}: GuestSelectorProps) {
  return (
    <fieldset className={cn("space-y-3", className)}>
      <legend className="mb-2 font-sans text-small font-medium text-foreground">
        Guests & rooms
      </legend>
      <Counter
        label="Adults"
        hint="Ages 12+"
        value={adults}
        min={1}
        max={12}
        onChange={onAdultsChange}
      />
      <Counter
        label="Children"
        hint="Ages 0–11"
        value={childCount}
        min={0}
        max={8}
        onChange={onChildrenChange}
      />
      <Counter
        label="Rooms"
        value={rooms}
        min={1}
        max={6}
        onChange={onRoomsChange}
      />
      {(adultsError || roomsError) && (
        <p role="alert" className="text-small text-destructive">
          {adultsError || roomsError}
        </p>
      )}
    </fieldset>
  );
}
