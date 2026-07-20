"use client";

import { useEffect, useId, useRef, useState } from "react";
import {
  DayPicker,
  type DateRange,
} from "react-day-picker";
import { format } from "date-fns";
import { Calendar, ChevronLeft, ChevronRight } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { cn } from "@/lib/utils";
import "react-day-picker/style.css";

type DatePickerProps = {
  checkIn: Date | null;
  checkOut: Date | null;
  onChange: (range: { checkIn: Date | null; checkOut: Date | null }) => void;
  checkInError?: string;
  checkOutError?: string;
  className?: string;
};

/**
 * Luxury range date picker — glass popover, mobile-friendly.
 */
export function DatePicker({
  checkIn,
  checkOut,
  onChange,
  checkInError,
  checkOutError,
  className,
}: DatePickerProps) {
  const [open, setOpen] = useState(false);
  const id = useId();
  const rootRef = useRef<HTMLDivElement>(null);
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const selected: DateRange | undefined =
    checkIn || checkOut
      ? { from: checkIn ?? undefined, to: checkOut ?? undefined }
      : undefined;

  useEffect(() => {
    if (!open) return;
    const onPointer = (e: MouseEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const label =
    checkIn && checkOut
      ? `${format(checkIn, "d MMM yyyy")} → ${format(checkOut, "d MMM yyyy")}`
      : checkIn
        ? `${format(checkIn, "d MMM yyyy")} → Select check-out`
        : "Select check-in & check-out";

  return (
    <div ref={rootRef} className={cn("relative", className)}>
      <label
        htmlFor={id}
        className="mb-2 block font-sans text-small font-medium text-foreground"
      >
        Stay dates <span className="text-destructive">*</span>
      </label>
      <button
        id={id}
        type="button"
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-describedby={
          checkInError || checkOutError ? `${id}-error` : undefined
        }
        onClick={() => setOpen((v) => !v)}
        className={cn(
          "flex h-12 w-full items-center gap-3 rounded-2xl border bg-[var(--field-bg)] px-4 text-left font-sans text-small shadow-soft",
          "transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
          checkInError || checkOutError
            ? "border-[var(--field-error)]"
            : "border-[var(--field-border)] hover:border-gold/40"
        )}
      >
        <Calendar className="size-4 shrink-0 text-gold-accent" aria-hidden />
        <span
          className={cn(
            "flex-1 truncate",
            !checkIn && "text-muted-foreground"
          )}
        >
          {label}
        </span>
      </button>
      {(checkInError || checkOutError) && (
        <p id={`${id}-error`} role="alert" className="mt-2 text-small text-destructive">
          {checkInError || checkOutError}
        </p>
      )}

      <AnimatePresence>
        {open && (
          <motion.div
            role="dialog"
            aria-label="Select stay dates"
            className="absolute left-0 right-0 z-30 mt-2 overflow-hidden rounded-2xl border border-gold/20 bg-background p-3 shadow-floating tablet:left-auto tablet:right-auto tablet:w-auto"
            initial={{ opacity: 0, y: 8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 6, scale: 0.98 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          >
            <DayPicker
              mode="range"
              selected={selected}
              onSelect={(range) => {
                onChange({
                  checkIn: range?.from ?? null,
                  checkOut: range?.to ?? null,
                });
                if (range?.from && range?.to) setOpen(false);
              }}
              disabled={{ before: today }}
              numberOfMonths={1}
              showOutsideDays
              className="rdp-luxury"
              classNames={{
                root: "rdp-luxury text-foreground",
                months: "flex flex-col",
                month: "space-y-3",
                month_caption: "flex items-center justify-center relative h-10",
                caption_label: "font-display text-subtitle",
                nav: "absolute inset-x-0 top-0 flex items-center justify-between px-1",
                button_previous:
                  "inline-flex size-8 items-center justify-center rounded-xl hover:bg-gold/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold",
                button_next:
                  "inline-flex size-8 items-center justify-center rounded-xl hover:bg-gold/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold",
                weekdays: "flex",
                weekday:
                  "w-9 text-center text-caption normal-case tracking-normal text-muted-foreground",
                week: "mt-1 flex",
                day: "relative size-9 p-0 text-center text-small",
                day_button:
                  "size-9 rounded-xl font-sans transition-colors hover:bg-gold/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold",
                selected: "bg-gold text-dark hover:bg-gold",
                range_start: "rounded-l-xl bg-gold text-dark",
                range_end: "rounded-r-xl bg-gold text-dark",
                range_middle: "bg-gold/15 text-foreground rounded-none",
                today: "font-semibold text-gold-accent",
                outside: "text-muted-foreground/40",
                disabled: "text-muted-foreground/30 opacity-50",
              }}
              components={{
                Chevron: ({ orientation }) =>
                  orientation === "left" ? (
                    <ChevronLeft className="size-4" />
                  ) : (
                    <ChevronRight className="size-4" />
                  ),
              }}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
