"use client";

import { motion, useReducedMotion } from "framer-motion";
import { MapPin } from "lucide-react";
import { HOTEL_CONTACT } from "@/data/contact";
import { luxuryEase } from "@/lib/motion";
import { cn } from "@/lib/utils";

type MapSectionProps = {
  className?: string;
};

/**
 * Luxury-framed map embed placeholder — Google Maps future-ready.
 */
export function MapSection({ className }: MapSectionProps) {
  const reduceMotion = useReducedMotion();
  const embedSrc =
    HOTEL_CONTACT.mapsEmbedUrl ?? HOTEL_CONTACT.mapsPlaceholderUrl;

  return (
    <motion.div
      className={cn("relative", className)}
      initial={reduceMotion ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-10%" }}
      transition={{ duration: 0.75, ease: luxuryEase }}
      data-maps-api-ready="true"
    >
      <div className="relative overflow-hidden rounded-2xl border border-gold/25 bg-muted shadow-large">
        <div className="relative aspect-[4/5] min-h-[320px] tablet:aspect-[5/6] laptop:aspect-auto laptop:min-h-[560px]">
          <iframe
            title={`Map — ${HOTEL_CONTACT.name}`}
            src={embedSrc}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="absolute inset-0 size-full border-0"
            allowFullScreen
          />
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-gold/20"
          />
        </div>

        <div className="absolute bottom-4 left-4 right-4 rounded-2xl border border-gold/25 bg-white/90 p-4 shadow-floating backdrop-blur-xl tablet:left-6 tablet:right-auto tablet:max-w-xs">
          <div className="flex items-start gap-3">
            <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-gold text-dark shadow-gold">
              <MapPin className="size-4" aria-hidden />
            </span>
            <div>
              <p className="font-display text-title text-dark">
                {HOTEL_CONTACT.name}
              </p>
              <p className="mt-1 font-sans text-small leading-relaxed text-muted-foreground">
                {HOTEL_CONTACT.addressFull}
              </p>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
