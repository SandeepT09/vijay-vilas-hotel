"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { experienceLinks, exploreLinks, type FooterNavLink } from "@/data/footer";
import { luxuryEase } from "@/lib/motion";
import { cn } from "@/lib/utils";

type FooterLinksProps = {
  className?: string;
};

/**
 * Explore + Experiences link columns.
 */
export function FooterLinks({ className }: FooterLinksProps) {
  return (
    <div className={cn("grid grid-cols-2 gap-8 tablet:gap-10", className)}>
      <LinkColumn title="Explore" links={exploreLinks} />
      <LinkColumn title="Experiences" links={experienceLinks} delay={0.06} />
    </div>
  );
}

function LinkColumn({
  title,
  links,
  delay = 0,
}: {
  title: string;
  links: FooterNavLink[];
  delay?: number;
}) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.nav
      aria-label={title}
      initial={reduceMotion ? false : { opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-6%" }}
      transition={{ duration: 0.6, delay, ease: luxuryEase }}
    >
      <p className="font-sans text-[0.7rem] font-semibold uppercase tracking-[0.22em] text-gold">
        {title}
      </p>
      <ul className="mt-5 space-y-3" role="list">
        {links.map((link) => (
          <li key={link.id}>
            <Link
              href={link.href}
              className={cn(
                "group inline-flex items-center font-sans text-small text-white/60 transition",
                "hover:text-gold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
              )}
            >
              <span
                aria-hidden
                className="mr-0 w-0 overflow-hidden opacity-0 transition-all duration-300 group-hover:mr-2 group-hover:w-3 group-hover:opacity-100"
              >
                <span className="inline-block h-px w-3 bg-gold" />
              </span>
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </motion.nav>
  );
}
