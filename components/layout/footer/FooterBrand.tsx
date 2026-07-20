"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import {
  FacebookIcon,
  InstagramIcon,
} from "@/components/layout/SocialIcons";
import { FOOTER_BRAND, footerSocial } from "@/data/footer";
import { luxuryEase } from "@/lib/motion";
import { cn } from "@/lib/utils";

type FooterBrandProps = {
  className?: string;
};

/**
 * Footer brand column — logo, tagline, story, social.
 */
export function FooterBrand({ className }: FooterBrandProps) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      className={cn("max-w-sm", className)}
      initial={reduceMotion ? false : { opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-6%" }}
      transition={{ duration: 0.65, ease: luxuryEase }}
    >
      <Link
        href="/"
        className="group inline-block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
      >
        <p className="font-sans text-[0.65rem] font-semibold uppercase tracking-[0.32em] text-gold">
          Kannauj
        </p>
        <p className="mt-2 font-display text-2xl text-white transition group-hover:text-gold tablet:text-3xl">
          {FOOTER_BRAND.name}
        </p>
      </Link>
      <p className="mt-4 font-display text-h4 italic leading-snug text-gold/90">
        {FOOTER_BRAND.tagline}
      </p>
      <p className="mt-4 font-sans text-small leading-relaxed text-white/55">
        {FOOTER_BRAND.story}
      </p>

      <ul className="mt-6 flex flex-wrap gap-2.5" role="list" aria-label="Social media">
        {footerSocial.map((item) => (
          <li key={item.id}>
            <a
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={item.label}
              className={cn(
                "inline-flex size-10 items-center justify-center rounded-full border border-white/15 bg-white/5 text-gold",
                "transition-all duration-300 hover:-translate-y-0.5 hover:border-gold/50 hover:bg-gold hover:text-dark hover:shadow-gold",
                "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
              )}
            >
              <FooterSocialIcon id={item.id} />
            </a>
          </li>
        ))}
      </ul>
    </motion.div>
  );
}

function FooterSocialIcon({ id }: { id: string }) {
  if (id === "instagram") return <InstagramIcon className="size-4" aria-hidden />;
  if (id === "facebook") return <FacebookIcon className="size-4" aria-hidden />;
  if (id === "google") {
    return (
      <svg viewBox="0 0 24 24" className="size-4" fill="currentColor" aria-hidden>
        <path d="M12 2C8.1 2 5 5.1 5 9c0 5.2 7 13 7 13s7-7.8 7-13c0-3.9-3.1-7-7-7Zm0 9.5A2.5 2.5 0 1 1 12 6a2.5 2.5 0 0 1 0 5.5Z" />
      </svg>
    );
  }
  if (id === "linkedin") {
    return (
      <svg viewBox="0 0 24 24" className="size-4" fill="currentColor" aria-hidden>
        <path d="M6.5 8.5a1.75 1.75 0 1 1 0-3.5 1.75 1.75 0 0 1 0 3.5ZM5.25 10h2.5v9h-2.5v-9Zm5 0h2.4v1.23h.03c.33-.63 1.15-1.3 2.37-1.3 2.53 0 3 1.67 3 3.84V19h-2.5v-4.4c0-1.05-.02-2.4-1.46-2.4-1.46 0-1.68 1.14-1.68 2.32V19h-2.5v-9Z" />
      </svg>
    );
  }
  return (
    <svg
      viewBox="0 0 24 24"
      className="size-4"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      aria-hidden
    >
      <path d="M4 8.5 12 4l8 4.5v7L12 20l-8-4.5v-7Z" />
      <path d="M12 12v8" />
    </svg>
  );
}
