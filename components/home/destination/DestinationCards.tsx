"use client";

import Image from "next/image";
import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import useEmblaCarousel from "embla-carousel-react";
import {
  ATTRACTION_FILTERS,
  attractions,
  filterAttractions,
  type Attraction,
  type AttractionCategory,
} from "@/data/destination";
import { luxuryEase } from "@/lib/motion";
import { cn } from "@/lib/utils";

type DestinationCardsProps = {
  className?: string;
};

/**
 * Interactive attractions — image swap on hover/focus + category filters.
 */
export function DestinationCards({ className }: DestinationCardsProps) {
  const reduceMotion = useReducedMotion();
  const [category, setCategory] = useState<AttractionCategory>("All");
  const filtered = useMemo(
    () => filterAttractions(attractions, category),
    [category]
  );
  const [active, setActive] = useState<Attraction>(attractions[0]);

  useEffect(() => {
    if (filtered[0]) setActive(filtered[0]);
  }, [filtered]);

  const [emblaRef, emblaApi] = useEmblaCarousel({
    align: "start",
    containScroll: "trimSnaps",
  });

  useEffect(() => {
    if (!emblaApi) return;
    const onSelect = () => {
      const item = filtered[emblaApi.selectedScrollSnap()];
      if (item) setActive(item);
    };
    emblaApi.on("select", onSelect);
    return () => {
      emblaApi.off("select", onSelect);
    };
  }, [emblaApi, filtered]);

  useEffect(() => {
    emblaApi?.scrollTo(0);
  }, [filtered, emblaApi]);

  return (
    <div className={cn("relative", className)}>
      <motion.header
        className="mb-8 max-w-2xl"
        initial={reduceMotion ? false : { opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, ease: luxuryEase }}
      >
        <p className="text-caption text-gold-accent">Places to Discover</p>
        <h3 className="mt-3 font-display text-h2 text-dark text-balance">
          Attractions Within Reach
        </h3>
      </motion.header>

      <div
        role="tablist"
        aria-label="Filter attractions"
        className="mb-8 flex gap-1 overflow-x-auto pb-1 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden rounded-2xl border border-border/60 bg-white/55 p-1.5 shadow-soft backdrop-blur-xl"
      >
        {ATTRACTION_FILTERS.map((filter) => {
          const selected = category === filter;
          return (
            <button
              key={filter}
              type="button"
              role="tab"
              aria-selected={selected}
              onClick={() => setCategory(filter)}
              className={cn(
                "relative shrink-0 rounded-xl px-3.5 py-2 font-sans text-[0.7rem] font-semibold tracking-wide transition-colors",
                "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold",
                selected
                  ? "text-dark"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              {selected && (
                <motion.span
                  layoutId="destination-filter-pill"
                  className="absolute inset-0 rounded-xl border border-gold/35 bg-gold/12"
                  transition={{ duration: 0.35, ease: luxuryEase }}
                />
              )}
              <span className="relative z-10">{filter}</span>
            </button>
          );
        })}
      </div>

      <div className="grid items-start gap-10 laptop:grid-cols-12 laptop:gap-12">
        <div className="relative laptop:col-span-5">
          <div
            aria-hidden
            className="pointer-events-none absolute -inset-6 -z-10 rounded-full bg-gold/15 blur-3xl"
          />
          <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-muted shadow-large tablet:aspect-[5/6] laptop:aspect-[4/5] desktop:min-h-[520px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={active.id}
                className="absolute inset-0"
                initial={reduceMotion ? false : { opacity: 0, scale: 1.06 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={reduceMotion ? undefined : { opacity: 0, scale: 1.02 }}
                transition={{ duration: 0.7, ease: luxuryEase }}
              >
                <Image
                  src={active.image}
                  alt={active.title}
                  fill
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover"
                  priority={active.id === 1}
                />
              </motion.div>
            </AnimatePresence>
            <div
              aria-hidden
              className="absolute inset-0 bg-gradient-to-t from-dark/60 via-transparent to-dark/10"
            />
            <div className="absolute inset-x-0 bottom-0 p-6 tablet:p-8">
              <AnimatePresence mode="wait">
                <motion.div
                  key={active.id}
                  initial={reduceMotion ? false : { opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduceMotion ? undefined : { opacity: 0, y: -8 }}
                  transition={{ duration: 0.45, ease: luxuryEase }}
                >
                  <p className="text-caption text-gold">
                    {active.distance} · {active.travelTime}
                  </p>
                  <h4 className="mt-2 font-display text-h3 text-white">
                    {active.title}
                  </h4>
                  <p className="mt-2 max-w-md font-sans text-small leading-relaxed text-white/80">
                    {active.description}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>

        <div className="laptop:col-span-7">
          {/* Mobile swipe */}
          <div className="laptop:hidden">
            <div className="overflow-hidden" ref={emblaRef}>
              <div className="flex touch-pan-y gap-3">
                {filtered.map((item, index) => (
                  <div
                    key={item.id}
                    className="min-w-0 flex-[0_0_88%] min-[425px]:flex-[0_0_72%] tablet:flex-[0_0_48%]"
                  >
                    <AttractionCard
                      attraction={item}
                      active={active.id === item.id}
                      onSelect={() => setActive(item)}
                      index={index}
                    />
                  </div>
                ))}
              </div>
            </div>
            <p className="mt-3 text-center text-caption normal-case tracking-normal text-muted-foreground">
              Swipe to explore destinations
            </p>
          </div>

          <ul
            className="hidden max-h-[540px] gap-3 overflow-y-auto pr-1 laptop:grid desktop:max-h-[600px]"
            role="list"
          >
            {filtered.map((item, index) => (
              <li key={item.id}>
                <AttractionCard
                  attraction={item}
                  active={active.id === item.id}
                  onSelect={() => setActive(item)}
                  index={index}
                />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

type AttractionCardProps = {
  attraction: Attraction;
  active: boolean;
  onSelect: () => void;
  index?: number;
};

function AttractionCard({
  attraction,
  active,
  onSelect,
  index = 0,
}: AttractionCardProps) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.button
      type="button"
      onClick={onSelect}
      onFocus={onSelect}
      onMouseEnter={onSelect}
      aria-pressed={active}
      aria-label={`${attraction.title} — ${attraction.distance}`}
      initial={reduceMotion ? false : { opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-6%" }}
      transition={{
        duration: 0.5,
        delay: Math.min(index * 0.03, 0.28),
        ease: luxuryEase,
      }}
      className={cn(
        "group relative w-full rounded-2xl border p-4 text-left shadow-soft backdrop-blur-md",
        "transition-all duration-300 hover-glass-reflection",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2",
        active
          ? "border-gold bg-gold/10 shadow-gold -translate-y-0.5"
          : "border-border/70 bg-white/70 hover:border-gold/35 hover:-translate-y-0.5"
      )}
    >
      {active && (
        <span
          aria-hidden
          className="absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-gold to-transparent"
        />
      )}
      <div className="flex flex-wrap items-center gap-2">
        <h4 className="font-display text-title text-dark">{attraction.title}</h4>
        <span className="rounded-full border border-gold/20 bg-gold/8 px-2 py-0.5 text-caption text-gold-accent">
          {attraction.category}
        </span>
      </div>
      <p className="mt-2 text-caption normal-case tracking-normal text-gold-accent">
        {attraction.distance} · {attraction.travelTime}
      </p>
      <p className="mt-2 line-clamp-2 font-sans text-small leading-relaxed text-muted-foreground">
        {attraction.description}
      </p>
    </motion.button>
  );
}
