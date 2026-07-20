"use client";

import { CloudSun, Droplets, Sunrise, Sunset } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { WEATHER_PLACEHOLDER } from "@/data/destination";
import { luxuryEase } from "@/lib/motion";
import { cn } from "@/lib/utils";

type WeatherCardProps = {
  className?: string;
};

/**
 * Kannauj weather placeholder — future weather API ready.
 * Distinct from hero WeatherCard.
 */
export function WeatherCard({ className }: WeatherCardProps) {
  const reduceMotion = useReducedMotion();
  const w = WEATHER_PLACEHOLDER;

  return (
    <motion.aside
      aria-label="Kannauj weather overview"
      data-weather-api-ready="true"
      className={cn(
        "relative overflow-hidden rounded-2xl border border-gold/25 bg-white/70 p-6 shadow-floating backdrop-blur-xl tablet:p-8",
        "hover-glass-reflection",
        className
      )}
      initial={reduceMotion ? false : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-8%" }}
      transition={{ duration: 0.65, ease: luxuryEase }}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute -right-10 -top-10 size-36 rounded-full bg-gold/15 blur-3xl"
      />

      <div className="relative flex flex-col gap-6 tablet:flex-row tablet:items-center tablet:justify-between">
        <div>
          <p className="text-caption text-gold-accent">{w.location}</p>
          <div className="mt-3 flex items-end gap-3">
            <CloudSun className="size-10 text-gold-accent" aria-hidden />
            <p className="font-display text-h1 tabular-nums text-dark">
              {w.temperature}
              <span className="text-h3">{w.unit}</span>
            </p>
          </div>
          <p className="mt-2 font-sans text-body text-muted-foreground">
            {w.condition}
          </p>
        </div>

        <ul
          className="grid grid-cols-3 gap-4 tablet:gap-6"
          role="list"
          aria-label="Sun and humidity"
        >
          <li className="text-center">
            <Sunrise className="mx-auto size-4 text-gold-accent" aria-hidden />
            <p className="mt-2 text-caption text-muted-foreground">Sunrise</p>
            <p className="mt-1 font-sans text-small font-semibold text-foreground">
              {w.sunrise}
            </p>
          </li>
          <li className="text-center">
            <Sunset className="mx-auto size-4 text-gold-accent" aria-hidden />
            <p className="mt-2 text-caption text-muted-foreground">Sunset</p>
            <p className="mt-1 font-sans text-small font-semibold text-foreground">
              {w.sunset}
            </p>
          </li>
          <li className="text-center">
            <Droplets className="mx-auto size-4 text-gold-accent" aria-hidden />
            <p className="mt-2 text-caption text-muted-foreground">Humidity</p>
            <p className="mt-1 font-sans text-small font-semibold text-foreground">
              {w.humidity}
            </p>
          </li>
        </ul>
      </div>

      <p className="relative mt-5 font-sans text-small text-muted-foreground">
        Placeholder conditions — connect a weather API when ready.
      </p>
    </motion.aside>
  );
}
