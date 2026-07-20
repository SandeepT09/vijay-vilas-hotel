"use client";

import { useEffect, useState } from "react";
import { CloudSun } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { HERO_WEATHER } from "@/lib/hero";
import { luxuryEase } from "@/lib/motion";
import { cn } from "@/lib/utils";

type WeatherCardProps = {
  className?: string;
};

/**
 * Glass weather / time card — placeholder weather, live clock.
 */
export function WeatherCard({ className }: WeatherCardProps) {
  const reduceMotion = useReducedMotion();
  const [time, setTime] = useState("");

  useEffect(() => {
    const tick = () => {
      setTime(
        new Intl.DateTimeFormat("en-IN", {
          hour: "2-digit",
          minute: "2-digit",
          hour12: true,
          timeZone: "Asia/Kolkata",
        }).format(new Date())
      );
    };
    tick();
    const id = window.setInterval(tick, 30_000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <motion.aside
      aria-label={`Local weather in ${HERO_WEATHER.city}`}
      className={cn(
        "pointer-events-none absolute right-4 top-[calc(var(--topbar-height)+var(--header-height)+0.75rem)] z-20",
        "hidden w-[9.5rem] rounded-2xl border border-white/15 bg-white/[0.07] p-3.5 shadow-glass backdrop-blur-xl",
        "tablet:block laptop:right-8 laptop:top-[calc(var(--topbar-height)+var(--header-height)+1.25rem)] laptop:w-[10.5rem] laptop:p-4",
        className
      )}
      initial={reduceMotion ? false : { opacity: 0, y: -12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 1.2, duration: 0.7, ease: luxuryEase }}
    >
      <div className="flex items-start justify-between gap-2">
        <div>
          <p className="text-caption text-gold">{HERO_WEATHER.city}</p>
          <p className="mt-1 font-display text-title text-white">
            {HERO_WEATHER.temperature}
          </p>
        </div>
        <CloudSun className="size-5 text-gold/80" aria-hidden />
      </div>
      <p className="mt-2 font-sans text-[0.7rem] text-white/55">
        {HERO_WEATHER.condition}
      </p>
      <p className="mt-3 border-t border-white/10 pt-2 font-sans text-[0.65rem] tracking-wide text-white/45">
        {time || "—"}
      </p>
    </motion.aside>
  );
}
