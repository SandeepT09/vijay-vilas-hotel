"use client";

import Link from "next/link";
import { AboutStory } from "@/components/home/about/AboutStory";
import { AboutStats } from "@/components/home/about/AboutStats";

/**
 * Homepage About Preview — story + proof only.
 * Full experience: /about
 */
export function HomeAboutPreview() {
  return (
    <section
      id="about"
      aria-label="About Vijay Vilas Luxury Hotel"
      className="relative scroll-mt-24"
    >
      <AboutStory />
      <AboutStats />
      <div className="bg-[#F8F7F4] pb-12 text-center tablet:pb-14">
        <Link
          href="/about"
          className="inline-flex items-center font-sans text-small font-semibold text-gold-accent transition hover:text-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
        >
          Discover Our Story
          <span aria-hidden className="ml-2">
            →
          </span>
        </Link>
      </div>
    </section>
  );
}
