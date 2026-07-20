"use client";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { CTA_LABEL } from "@/lib/constants";

type ReservationModalPlaceholderProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

/**
 * Placeholder shell only — full reservation modal arrives in a later phase.
 * Intentionally not a booking form / WhatsApp flow yet.
 */
export function ReservationModalPlaceholder({
  open,
  onOpenChange,
}: ReservationModalPlaceholderProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md border-gold/20">
        <DialogHeader>
          <DialogTitle className="font-display text-h3">
            {CTA_LABEL}
          </DialogTitle>
          <DialogDescription className="text-body text-muted-foreground">
            Our private reservation experience is being prepared. This dialog is
            a placeholder — guest details and WhatsApp handoff will arrive next.
          </DialogDescription>
        </DialogHeader>
        <div
          aria-hidden
          className="mt-2 h-px w-16 bg-gradient-to-r from-gold to-transparent"
        />
      </DialogContent>
    </Dialog>
  );
}
