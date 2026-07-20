"use client";

import { MapPin, Navigation } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { footerContact } from "@/data/footer";
import { luxuryEase } from "@/lib/motion";
import { cn } from "@/lib/utils";

type FooterContactProps = {
  className?: string;
};

/**
 * Footer contact column.
 */
export function FooterContact({ className }: FooterContactProps) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      className={cn(className)}
      initial={reduceMotion ? false : { opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-6%" }}
      transition={{ duration: 0.6, delay: 0.08, ease: luxuryEase }}
    >
      <p className="font-sans text-[0.7rem] font-semibold uppercase tracking-[0.22em] text-gold">
        Contact
      </p>

      <address className="mt-5 not-italic">
        <div className="flex gap-2">
          <MapPin className="mt-0.5 size-3.5 shrink-0 text-gold" aria-hidden />
          <p className="font-sans text-small leading-relaxed text-white/60">
            {footerContact.addressLines.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </p>
        </div>
      </address>

      <ul className="mt-5 space-y-2.5 font-sans text-small text-white/60" role="list">
        <li>
          <a
            href={footerContact.phoneHref}
            className="transition hover:text-gold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
          >
            {footerContact.phoneDisplay}
          </a>
        </li>
        <li>
          <a
            href={footerContact.emailHref}
            className="transition hover:text-gold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
          >
            {footerContact.email}
          </a>
        </li>
        <li>{footerContact.hours}</li>
        <li>{footerContact.checkIn}</li>
        <li>{footerContact.checkOut}</li>
      </ul>

      <a
        href={footerContact.mapsDirectionsUrl}
        target="_blank"
        rel="noopener noreferrer"
        className={cn(
          "mt-6 inline-flex h-11 items-center gap-2 rounded-2xl border border-gold/35 bg-gold/10 px-4",
          "font-sans text-small font-semibold text-gold",
          "transition-all duration-300 hover:bg-gold hover:text-dark hover:shadow-gold",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
        )}
      >
        <Navigation className="size-3.5" aria-hidden />
        Google Maps
      </a>
    </motion.div>
  );
}
