"use client";

import { PhoneCall } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { HOTEL_CONTACT } from "@/data/contact";
import { luxuryEase } from "@/lib/motion";
import { cn } from "@/lib/utils";

type EmergencyCardProps = {
  className?: string;
};

/**
 * Subtle luxury emergency contact card.
 */
export function EmergencyCard({ className }: EmergencyCardProps) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.aside
      aria-label="Emergency contact"
      className={cn(
        "rounded-2xl border border-border/50 bg-white/50 p-5 shadow-soft backdrop-blur-md",
        className
      )}
      initial={reduceMotion ? false : { opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.55, ease: luxuryEase }}
    >
      <div className="flex items-start gap-3">
        <span className="flex size-9 shrink-0 items-center justify-center rounded-full border border-gold/25 bg-gold/8 text-gold-accent">
          <PhoneCall className="size-4" aria-hidden />
        </span>
        <div>
          <p className="text-caption text-muted-foreground">Emergency Contact</p>
          <a
            href={HOTEL_CONTACT.emergencyPhoneHref}
            className="mt-1 inline-block font-display text-title text-dark transition hover:text-gold-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
          >
            {HOTEL_CONTACT.emergencyPhoneDisplay}
          </a>
          <p className="mt-1 font-sans text-small text-muted-foreground">
            {HOTEL_CONTACT.emergencyNote}
          </p>
        </div>
      </div>
    </motion.aside>
  );
}
