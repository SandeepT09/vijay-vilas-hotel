"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Check } from "lucide-react";
import { HOTEL_CONFIG } from "@/config/hotel";
import { luxuryEase } from "@/lib/motion";
import { cn } from "@/lib/utils";

type ConfirmationScreenProps = {
  className?: string;
};

/**
 * Step 3 — luxury confirmation with checkmark animation.
 * WhatsApp is never mentioned here.
 */
export function ConfirmationScreen({ className }: ConfirmationScreenProps) {
  const reduceMotion = useReducedMotion();

  return (
    <div
      className={cn(
        "flex flex-col items-center px-2 py-6 text-center tablet:py-10",
        className
      )}
    >
      <motion.div
        className="relative mb-8 flex size-20 items-center justify-center rounded-full bg-gold/15"
        initial={reduceMotion ? false : { scale: 0.6, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.55, ease: luxuryEase }}
        aria-hidden
      >
        <motion.span
          className="absolute inset-0 rounded-full border border-gold/40"
          initial={reduceMotion ? false : { scale: 0.8, opacity: 0.8 }}
          animate={{ scale: 1.35, opacity: 0 }}
          transition={{ duration: 1.2, ease: luxuryEase }}
        />
        <motion.div
          initial={reduceMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.15, duration: 0.4 }}
          className="flex size-14 items-center justify-center rounded-full bg-gold text-dark shadow-gold"
        >
          <motion.span
            initial={reduceMotion ? false : { scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.25, duration: 0.4, ease: luxuryEase }}
          >
            <Check className="size-7" strokeWidth={2.5} />
          </motion.span>
        </motion.div>
      </motion.div>

      <motion.div
        initial={reduceMotion ? false : { opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.35, duration: 0.6, ease: luxuryEase }}
      >
        <p className="text-caption text-gold-accent">Reservation ready</p>
        <h3 className="mt-3 text-balance font-display text-h2 text-foreground">
          Thank you for choosing {HOTEL_CONFIG.name}.
        </h3>
        <p className="mx-auto mt-4 max-w-md font-sans text-body text-muted-foreground">
          Your reservation request is ready. Click below to continue.
        </p>
      </motion.div>
    </div>
  );
}
