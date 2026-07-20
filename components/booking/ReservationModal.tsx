"use client";

import { useEffect } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowLeft, Loader2, X } from "lucide-react";
import { ReservationForm } from "@/components/booking/ReservationForm";
import { ReservationSummary } from "@/components/booking/ReservationSummary";
import { ConfirmationScreen } from "@/components/booking/ConfirmationScreen";
import { ReservationSteps } from "@/components/booking/ReservationSteps";
import { useFocusTrap } from "@/hooks/useFocusTrap";
import { useReservation } from "@/hooks/useReservation";
import { luxuryEase } from "@/lib/motion";
import { CTA_LABEL } from "@/lib/constants";
import { cn } from "@/lib/utils";
import type { RoomTypeId } from "@/config/hotel";

type ReservationModalProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  initialRoomType?: RoomTypeId | "";
};

/**
 * Fullscreen luxury reservation experience.
 * Form → Review → Confirmation → WhatsApp (final step only).
 */
export function ReservationModal({
  open,
  onOpenChange,
  initialRoomType = "",
}: ReservationModalProps) {
  const reduceMotion = useReducedMotion();
  const trapRef = useFocusTrap(open);
  const booking = useReservation({
    onComplete: () => onOpenChange(false),
    initialRoomType,
    open,
  });

  const {
    step,
    reset,
    goToReview,
    goToForm,
    goToConfirmation,
    continueToWhatsApp,
    isSubmitting,
  } = booking;

  useEffect(() => {
    if (!open) {
      const t = window.setTimeout(() => reset(""), 320);
      return () => window.clearTimeout(t);
    }
  }, [open, reset]);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onOpenChange(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onOpenChange]);

  const primaryLabel =
    step === "form"
      ? "Review Reservation"
      : step === "review"
        ? "Confirm Reservation"
        : "Continue Reservation";

  const onPrimary = () => {
    if (step === "form") goToReview();
    else if (step === "review") goToConfirmation();
    else void continueToWhatsApp();
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          ref={trapRef}
          role="dialog"
          aria-modal="true"
          aria-labelledby="reservation-title"
          className="fixed inset-0 z-[70] flex items-stretch justify-center"
          initial={reduceMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35, ease: luxuryEase }}
        >
          {/* Backdrop */}
          <button
            type="button"
            aria-label="Close reservation"
            className="absolute inset-0 bg-dark/60 backdrop-blur-md"
            onClick={() => onOpenChange(false)}
          />

          <motion.div
            className={cn(
              "relative z-10 flex h-full w-full flex-col overflow-hidden bg-background",
              "tablet:my-4 tablet:h-[min(92dvh,880px)] tablet:max-w-3xl tablet:rounded-2xl tablet:border tablet:border-gold/20 tablet:shadow-floating"
            )}
            initial={
              reduceMotion ? false : { opacity: 0, y: 24, scale: 0.98 }
            }
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduceMotion ? undefined : { opacity: 0, y: 16, scale: 0.98 }}
            transition={{ duration: 0.45, ease: luxuryEase }}
          >
            {/* Header */}
            <header className="flex shrink-0 items-center justify-between gap-3 border-b border-border px-5 py-4 tablet:px-8">
              <div className="min-w-0">
                <p className="text-caption text-gold-accent">Private reservation</p>
                <h2
                  id="reservation-title"
                  className="truncate font-display text-h4 text-foreground"
                >
                  {CTA_LABEL}
                </h2>
              </div>
              <button
                type="button"
                aria-label="Close"
                onClick={() => onOpenChange(false)}
                className="inline-flex size-11 items-center justify-center rounded-2xl border border-border bg-card text-foreground transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
              >
                <X className="size-4" />
              </button>
            </header>

            <div className="shrink-0 px-5 pt-5 tablet:px-8">
              <ReservationSteps current={step} />
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto overscroll-contain px-5 py-6 tablet:px-8">
              <AnimatePresence mode="wait">
                <motion.div
                  key={step}
                  initial={reduceMotion ? false : { opacity: 0, x: 16 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={reduceMotion ? undefined : { opacity: 0, x: -12 }}
                  transition={{ duration: 0.35, ease: luxuryEase }}
                >
                  {step === "form" && (
                    <ReservationForm booking={booking} onSubmit={goToReview} />
                  )}
                  {step === "review" && (
                    <ReservationSummary
                      values={booking.values}
                      onEdit={goToForm}
                    />
                  )}
                  {step === "confirmation" && <ConfirmationScreen />}
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Footer actions */}
            <footer className="shrink-0 border-t border-border bg-background/90 px-5 py-4 backdrop-blur-md tablet:px-8">
              <div className="flex flex-col-reverse gap-3 min-[425px]:flex-row min-[425px]:items-center min-[425px]:justify-between">
                <div>
                  {step === "review" ? (
                    <button
                      type="button"
                      onClick={goToForm}
                      className="inline-flex items-center gap-2 rounded-xl px-3 py-2 font-sans text-small font-semibold text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
                    >
                      <ArrowLeft className="size-3.5" aria-hidden />
                      Back to details
                    </button>
                  ) : step === "confirmation" ? (
                    <button
                      type="button"
                      onClick={goToForm}
                      className="inline-flex items-center gap-2 rounded-xl px-3 py-2 font-sans text-small font-semibold text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
                    >
                      <ArrowLeft className="size-3.5" aria-hidden />
                      Start over
                    </button>
                  ) : (
                    <p className="text-caption normal-case tracking-normal text-muted-foreground">
                      Secure · Complimentary enquiry
                    </p>
                  )}
                </div>

                <button
                  type="button"
                  onClick={onPrimary}
                  disabled={isSubmitting}
                  className={cn(
                    "group relative inline-flex h-12 min-w-[12rem] items-center justify-center overflow-hidden rounded-2xl px-7",
                    "bg-gold font-sans text-button font-semibold text-dark shadow-gold",
                    "transition-all duration-300 hover:scale-[1.02] hover:bg-gold-accent hover:text-white",
                    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2",
                    "disabled:pointer-events-none disabled:opacity-60 hover-gold-shine"
                  )}
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="mr-2 size-4 animate-spin" aria-hidden />
                      Preparing…
                    </>
                  ) : (
                    <span className="relative z-10">{primaryLabel}</span>
                  )}
                </button>
              </div>
            </footer>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
