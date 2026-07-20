"use client";

import { Pencil } from "lucide-react";
import { buildReservationSummary } from "@/lib/booking";
import type { ReservationFormValues } from "@/types/reservation";
import { GlassCard } from "@/components/ui/glass-card";
import { cn } from "@/lib/utils";

type ReservationSummaryProps = {
  values: ReservationFormValues;
  onEdit?: () => void;
  className?: string;
};

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-start justify-between gap-4 border-b border-border/60 py-3 last:border-0">
      <dt className="shrink-0 text-caption normal-case tracking-normal text-muted-foreground">
        {label}
      </dt>
      <dd className="text-right font-sans text-small font-medium text-foreground">
        {value}
      </dd>
    </div>
  );
}

/**
 * Step 2 — elegant review card before confirmation.
 */
export function ReservationSummary({
  values,
  onEdit,
  className,
}: ReservationSummaryProps) {
  const s = buildReservationSummary(values);

  return (
    <div className={cn("space-y-5", className)}>
      <div className="flex items-end justify-between gap-3">
        <div>
          <p className="text-caption text-gold-accent">Review</p>
          <h3 className="mt-1 font-display text-h3 text-foreground">
            Your reservation
          </h3>
        </div>
        {onEdit ? (
          <button
            type="button"
            onClick={onEdit}
            className="inline-flex items-center gap-1.5 rounded-xl px-3 py-2 font-sans text-small font-semibold text-gold-accent transition-colors hover:bg-gold/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
          >
            <Pencil className="size-3.5" aria-hidden />
            Edit
          </button>
        ) : null}
      </div>

      <GlassCard intensity="strong" padding="md" className="shadow-medium">
        <dl>
          <Row label="Guest" value={s.guestName} />
          <Row label="Phone" value={s.phone} />
          {s.email ? <Row label="Email" value={s.email} /> : null}
          <Row label="Room" value={s.room} />
          <Row
            label="Guests"
            value={`${s.adults} adult${s.adults === 1 ? "" : "s"}${
              s.children > 0
                ? `, ${s.children} child${s.children === 1 ? "" : "ren"}`
                : ""
            }`}
          />
          <Row
            label="Rooms"
            value={`${s.rooms} room${s.rooms === 1 ? "" : "s"}`}
          />
          <Row label="Check-in" value={s.checkIn} />
          <Row label="Check-out" value={s.checkOut} />
          <Row
            label="Nights"
            value={`${s.nights} night${s.nights === 1 ? "" : "s"}`}
          />
          {s.occasion !== "None" ? (
            <Row label="Occasion" value={s.occasion} />
          ) : null}
          {s.specialRequests ? (
            <Row label="Special request" value={s.specialRequests} />
          ) : null}
        </dl>
      </GlassCard>
    </div>
  );
}
