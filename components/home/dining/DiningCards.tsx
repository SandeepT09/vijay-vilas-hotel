"use client";

import Image from "next/image";
import {
  Bell,
  Briefcase,
  ChefHat,
  ClipboardList,
  Leaf,
  Lock,
  Moon,
  PartyPopper,
  Sparkles,
  Sun,
  Sunrise,
  Users,
  UtensilsCrossed,
  type LucideIcon,
} from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import useEmblaCarousel from "embla-carousel-react";
import { useEffect } from "react";
import type { DiningExperience, DiningIconId } from "@/lib/dining";
import { luxuryEase } from "@/lib/motion";
import { cn } from "@/lib/utils";

export const diningIconMap: Record<DiningIconId, LucideIcon> = {
  sunrise: Sunrise,
  sun: Sun,
  moon: Moon,
  lock: Lock,
  family: Users,
  party: PartyPopper,
  briefcase: Briefcase,
  leaf: Leaf,
  chef: ChefHat,
  utensils: UtensilsCrossed,
  sparkles: Sparkles,
  bell: Bell,
  menu: ClipboardList,
  users: Users,
};

type DiningCardsProps = {
  experiences: DiningExperience[];
  activeId: number;
  onSelect: (experience: DiningExperience) => void;
  className?: string;
};

/**
 * Interactive dining experience cards — desktop stack, mobile swipe.
 */
export function DiningCards({
  experiences,
  activeId,
  onSelect,
  className,
}: DiningCardsProps) {
  const [emblaRef, emblaApi] = useEmblaCarousel({
    align: "start",
    containScroll: "trimSnaps",
  });

  useEffect(() => {
    if (!emblaApi) return;
    const onSelectSlide = () => {
      const item = experiences[emblaApi.selectedScrollSnap()];
      if (item) onSelect(item);
    };
    emblaApi.on("select", onSelectSlide);
    return () => {
      emblaApi.off("select", onSelectSlide);
    };
  }, [emblaApi, experiences, onSelect]);

  return (
    <div className={cn("w-full", className)}>
      <div className="laptop:hidden">
        <div className="overflow-hidden" ref={emblaRef}>
          <div className="flex touch-pan-y gap-3">
            {experiences.map((experience, index) => (
              <div
                key={experience.id}
                className="min-w-0 flex-[0_0_88%] min-[425px]:flex-[0_0_72%] tablet:flex-[0_0_48%]"
              >
                <DiningCard
                  experience={experience}
                  active={activeId === experience.id}
                  onSelect={() => onSelect(experience)}
                  index={index}
                />
              </div>
            ))}
          </div>
        </div>
        <p className="mt-3 text-center text-caption normal-case tracking-normal text-muted-foreground">
          Swipe to explore dining
        </p>
      </div>

      <ul
        className="hidden max-h-[540px] gap-3 overflow-y-auto pr-1 laptop:grid desktop:max-h-[600px]"
        role="list"
      >
        {experiences.map((experience, index) => (
          <li key={experience.id}>
            <DiningCard
              experience={experience}
              active={activeId === experience.id}
              onSelect={() => onSelect(experience)}
              index={index}
            />
          </li>
        ))}
      </ul>
    </div>
  );
}

type DiningCardProps = {
  experience: DiningExperience;
  active: boolean;
  onSelect: () => void;
  index?: number;
};

function DiningCard({
  experience,
  active,
  onSelect,
  index = 0,
}: DiningCardProps) {
  const reduceMotion = useReducedMotion();
  const Icon = diningIconMap[experience.icon] ?? Sparkles;

  return (
    <motion.button
      type="button"
      onClick={onSelect}
      onFocus={onSelect}
      onMouseEnter={onSelect}
      aria-pressed={active}
      aria-label={`${experience.title} — ${experience.timing}`}
      initial={reduceMotion ? false : { opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-6%" }}
      transition={{
        duration: 0.5,
        delay: Math.min(index * 0.03, 0.28),
        ease: luxuryEase,
      }}
      className={cn(
        "group relative w-full overflow-hidden rounded-2xl border text-left shadow-soft backdrop-blur-md",
        "transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2",
        "hover-glass-reflection",
        active
          ? "border-gold bg-gold/10 shadow-gold -translate-y-0.5"
          : "border-border/70 bg-white/70 hover:border-gold/35 hover:bg-white hover:-translate-y-0.5"
      )}
    >
      {active && (
        <span
          aria-hidden
          className="absolute inset-x-8 top-0 z-10 h-px bg-gradient-to-r from-transparent via-gold to-transparent"
        />
      )}

      <div className="flex">
        <div className="relative hidden w-28 shrink-0 overflow-hidden tablet:block">
          <Image
            src={experience.image}
            alt=""
            fill
            sizes="112px"
            className={cn(
              "object-cover transition-transform duration-700",
              active ? "scale-105" : "group-hover:scale-105"
            )}
          />
        </div>

        <div className="flex flex-1 items-start gap-3 p-4">
          <span
            className={cn(
              "flex size-11 shrink-0 items-center justify-center rounded-2xl transition-colors",
              active
                ? "bg-gold text-dark shadow-gold"
                : "bg-gold/12 text-gold-accent group-hover:bg-gold/20"
            )}
          >
            <Icon className="size-5" aria-hidden />
          </span>
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="font-display text-title text-dark">
                {experience.title}
              </h3>
              <span className="rounded-full border border-gold/20 bg-gold/8 px-2 py-0.5 text-caption text-gold-accent">
                {experience.timing}
              </span>
            </div>
            <p className="mt-2 line-clamp-2 font-sans text-small leading-relaxed text-muted-foreground">
              {experience.description}
            </p>
          </div>
        </div>
      </div>
    </motion.button>
  );
}

type DiningFeatureImageProps = {
  experience: DiningExperience;
  className?: string;
};

/** Large immersive image synced to active dining experience */
export function DiningFeatureImage({
  experience,
  className,
}: DiningFeatureImageProps) {
  const reduceMotion = useReducedMotion();

  return (
    <div
      className={cn(
        "relative aspect-[4/5] overflow-hidden rounded-2xl bg-muted shadow-large tablet:aspect-[5/6] laptop:aspect-[4/5] desktop:min-h-[540px]",
        className
      )}
    >
      <AnimatePresence mode="wait">
        <motion.div
          key={experience.id}
          className="absolute inset-0"
          initial={reduceMotion ? false : { opacity: 0, scale: 1.06 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={reduceMotion ? undefined : { opacity: 0, scale: 1.02 }}
          transition={{ duration: 0.7, ease: luxuryEase }}
        >
          <Image
            src={experience.image}
            alt={experience.imageAlt}
            fill
            sizes="(max-width: 1024px) 100vw, 42vw"
            className="object-cover"
            priority={experience.id === 1}
          />
        </motion.div>
      </AnimatePresence>

      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-dark/55 via-transparent to-dark/10"
      />

      <div className="absolute inset-x-0 bottom-0 z-10 p-6 tablet:p-8">
        <AnimatePresence mode="wait">
          <motion.div
            key={experience.id}
            initial={reduceMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduceMotion ? undefined : { opacity: 0, y: -8 }}
            transition={{ duration: 0.45, ease: luxuryEase }}
          >
            <p className="text-caption text-gold">{experience.timing}</p>
            <h3 className="mt-2 font-display text-h3 text-white">
              {experience.title}
            </h3>
            <p className="mt-2 max-w-md font-sans text-small leading-relaxed text-white/80 laptop:text-body">
              {experience.description}
            </p>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
