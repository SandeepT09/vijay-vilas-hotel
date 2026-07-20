"use client";

import { cn } from "@/lib/utils";
import type { ReservationStep } from "@/types/reservation";

const STEPS: { id: ReservationStep; label: string }[] = [
  { id: "form", label: "Details" },
  { id: "review", label: "Review" },
  { id: "confirmation", label: "Confirm" },
];

type ReservationStepsProps = {
  current: ReservationStep;
  className?: string;
};

/**
 * Elegant progress indicator for the reservation flow.
 */
export function ReservationSteps({ current, className }: ReservationStepsProps) {
  const currentIndex = STEPS.findIndex((s) => s.id === current);

  return (
    <nav aria-label="Reservation progress" className={cn("w-full", className)}>
      <ol className="flex items-center justify-between gap-2">
        {STEPS.map((step, index) => {
          const active = index === currentIndex;
          const complete = index < currentIndex;
          return (
            <li key={step.id} className="flex flex-1 flex-col items-center gap-2">
              <div className="flex w-full items-center gap-2">
                {index > 0 ? (
                  <span
                    aria-hidden
                    className={cn(
                      "h-px flex-1",
                      complete || active ? "bg-gold/50" : "bg-border"
                    )}
                  />
                ) : (
                  <span className="flex-1" aria-hidden />
                )}
                <span
                  className={cn(
                    "flex size-8 items-center justify-center rounded-full font-sans text-[0.7rem] font-semibold transition-colors",
                    active && "bg-gold text-dark shadow-gold",
                    complete && !active && "bg-gold/20 text-gold-accent",
                    !active && !complete && "bg-muted text-muted-foreground"
                  )}
                  aria-current={active ? "step" : undefined}
                >
                  {index + 1}
                </span>
                {index < STEPS.length - 1 ? (
                  <span
                    aria-hidden
                    className={cn(
                      "h-px flex-1",
                      complete ? "bg-gold/50" : "bg-border"
                    )}
                  />
                ) : (
                  <span className="flex-1" aria-hidden />
                )}
              </div>
              <span
                className={cn(
                  "text-caption normal-case tracking-wide",
                  active ? "text-foreground" : "text-muted-foreground"
                )}
              >
                {step.label}
              </span>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
