"use client";

import {
  Building2,
  Clock,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { HOTEL_CONTACT } from "@/data/contact";
import { luxuryEase } from "@/lib/motion";
import { cn } from "@/lib/utils";

type ConciergeCardProps = {
  className?: string;
};

/**
 * Large luxury glass concierge identity card.
 */
export function ConciergeCard({ className }: ConciergeCardProps) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.article
      className={cn(
        "relative overflow-hidden rounded-2xl border border-gold/25 bg-white/70 p-6 shadow-floating backdrop-blur-xl tablet:p-8",
        "hover-glass-reflection",
        className
      )}
      initial={reduceMotion ? false : { opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-8%" }}
      transition={{ duration: 0.7, ease: luxuryEase }}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute -right-16 -top-16 size-48 rounded-full bg-gold/15 blur-3xl"
      />

      <div className="relative flex items-start gap-4">
        <span className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-gold/15 text-gold-accent">
          <Building2 className="size-5" aria-hidden />
        </span>
        <div>
          <p className="text-caption text-gold-accent">Concierge Desk</p>
          <h3 className="mt-2 font-display text-h3 text-dark">
            {HOTEL_CONTACT.name}
          </h3>
        </div>
      </div>

      <ul className="relative mt-8 space-y-5" role="list">
        <li className="flex gap-3">
          <MapPin className="mt-0.5 size-4 shrink-0 text-gold-accent" aria-hidden />
          <div>
            <p className="text-caption text-muted-foreground">Address</p>
            <address className="mt-1 not-italic font-sans text-body leading-relaxed text-foreground">
              {HOTEL_CONTACT.addressLines.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </address>
          </div>
        </li>
        <li className="flex gap-3">
          <Phone className="mt-0.5 size-4 shrink-0 text-gold-accent" aria-hidden />
          <div>
            <p className="text-caption text-muted-foreground">Phone</p>
            <a
              href={HOTEL_CONTACT.phoneHref}
              className="mt-1 inline-block font-sans text-body font-medium text-foreground transition hover:text-gold-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
            >
              {HOTEL_CONTACT.phoneDisplay}
            </a>
          </div>
        </li>
        <li className="flex gap-3">
          <Mail className="mt-0.5 size-4 shrink-0 text-gold-accent" aria-hidden />
          <div>
            <p className="text-caption text-muted-foreground">Email</p>
            <a
              href={HOTEL_CONTACT.emailHref}
              className="mt-1 inline-block font-sans text-body font-medium text-foreground transition hover:text-gold-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
            >
              {HOTEL_CONTACT.email}
            </a>
          </div>
        </li>
        <li className="flex gap-3">
          <Clock className="mt-0.5 size-4 shrink-0 text-gold-accent" aria-hidden />
          <div>
            <p className="text-caption text-muted-foreground">Business Hours</p>
            <p className="mt-1 font-sans text-body text-foreground">
              {HOTEL_CONTACT.businessHours}
            </p>
            <p className="mt-1 font-sans text-small text-muted-foreground">
              {HOTEL_CONTACT.hoursDetail}
            </p>
          </div>
        </li>
      </ul>
    </motion.article>
  );
}
