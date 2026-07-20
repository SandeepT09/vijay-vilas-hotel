"use client";

import { Container } from "@/components/common/Container";
import { HeroBackground } from "@/components/home/HeroBackground";
import { HeroContent } from "@/components/home/HeroContent";
import { HeroButtons } from "@/components/home/HeroButtons";
import { HeroBadges } from "@/components/home/HeroBadges";
import { HeroHighlights } from "@/components/home/HeroHighlights";
import { WeatherCard } from "@/components/home/WeatherCard";
import { ScrollIndicator } from "@/components/home/ScrollIndicator";

/**
 * Cinematic luxury hero — immersive first impression for Vijay Vilas.
 * Composes background, content, CTAs, badges, highlights, weather & scroll cue.
 */
export function Hero() {
  return (
    <section
      aria-label="Welcome to Vijay Vilas Luxury Hotel"
      className="relative isolate flex min-h-dvh flex-col overflow-hidden bg-dark"
    >
      <HeroBackground />
      <WeatherCard />

      <Container className="relative z-10 flex flex-1 flex-col justify-end pb-24 pt-[calc(var(--topbar-height)+var(--header-height)+2.5rem)] tablet:pb-28 laptop:justify-center laptop:pb-24 laptop:pt-[calc(var(--topbar-height)+var(--header-height)+3rem)]">
        <div className="grid items-end gap-10 laptop:grid-cols-12 laptop:gap-8 desktop:gap-12">
          {/* Primary narrative — dominant column */}
          <div className="laptop:col-span-7 desktop:col-span-7">
            <HeroContent />
            <HeroButtons />
            <HeroBadges />
          </div>

          {/* Highlights — layered beside content on desktop */}
          <div className="laptop:col-span-5 laptop:pb-2 desktop:col-span-4 desktop:col-start-9">
            <HeroHighlights />
          </div>
        </div>
      </Container>

      <ScrollIndicator />
    </section>
  );
}
