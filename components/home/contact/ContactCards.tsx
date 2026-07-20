"use client";

import {
  Mail,
  MessageCircle,
  Navigation,
  Phone,
  type LucideIcon,
} from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import {
  FacebookIcon,
  InstagramIcon,
} from "@/components/layout/SocialIcons";
import { contactActions, socialLinks, type ContactActionId } from "@/data/contact";
import { luxuryEase } from "@/lib/motion";
import { cn } from "@/lib/utils";

const actionIcons: Record<ContactActionId, LucideIcon> = {
  call: Phone,
  email: Mail,
  whatsapp: MessageCircle,
  directions: Navigation,
};

type ContactCardsProps = {
  className?: string;
};

/**
 * Interactive contact action cards + social links.
 */
export function ContactCards({ className }: ContactCardsProps) {
  const reduceMotion = useReducedMotion();

  return (
    <div className={cn("space-y-8", className)}>
      <ul className="grid gap-4 tablet:grid-cols-2" role="list">
        {contactActions.map((action, index) => {
          const Icon = actionIcons[action.id];
          return (
            <motion.li
              key={action.id}
              initial={reduceMotion ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-6%" }}
              transition={{
                duration: 0.5,
                delay: Math.min(index * 0.05, 0.24),
                ease: luxuryEase,
              }}
            >
              <a
                href={action.href}
                target={action.external ? "_blank" : undefined}
                rel={action.external ? "noopener noreferrer" : undefined}
                className={cn(
                  "group flex h-full gap-4 rounded-2xl border border-border/70 bg-white/70 p-5 shadow-soft backdrop-blur-md",
                  "transition-all duration-300 hover:-translate-y-0.5 hover:border-gold/40 hover:shadow-medium hover-glass-reflection",
                  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
                )}
              >
                <span className="flex size-11 shrink-0 items-center justify-center rounded-2xl bg-gold/12 text-gold-accent transition-transform duration-300 group-hover:scale-110 group-hover:bg-gold group-hover:text-dark group-hover:shadow-gold">
                  <Icon className="size-5" aria-hidden />
                </span>
                <span>
                  <span className="block font-display text-title text-dark">
                    {action.title}
                  </span>
                  <span className="mt-1 block font-sans text-small leading-relaxed text-muted-foreground">
                    {action.description}
                  </span>
                </span>
              </a>
            </motion.li>
          );
        })}
      </ul>

      <div>
        <p className="mb-4 text-caption text-gold-accent">Follow Our Journey</p>
        <ul className="flex flex-wrap gap-3" role="list">
          {socialLinks.map((link) => (
            <li key={link.id}>
              <a
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={link.label}
                className={cn(
                  "inline-flex size-11 items-center justify-center rounded-full border border-border/70 bg-white/70 text-gold-accent shadow-soft",
                  "transition-all duration-300 hover:-translate-y-0.5 hover:border-gold/40 hover:bg-gold hover:text-dark hover:shadow-gold",
                  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
                )}
              >
                <SocialGlyph id={link.id} />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function SocialGlyph({ id }: { id: string }) {
  if (id === "instagram") return <InstagramIcon className="size-4" aria-hidden />;
  if (id === "facebook") return <FacebookIcon className="size-4" aria-hidden />;
  if (id === "google") {
    return (
      <svg viewBox="0 0 24 24" className="size-4" aria-hidden fill="currentColor">
        <path d="M12 2C8.1 2 5 5.1 5 9c0 5.2 7 13 7 13s7-7.8 7-13c0-3.9-3.1-7-7-7Zm0 9.5A2.5 2.5 0 1 1 12 6a2.5 2.5 0 0 1 0 5.5Z" />
      </svg>
    );
  }
  return (
    <svg
      viewBox="0 0 24 24"
      className="size-4"
      aria-hidden
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
    >
      <path d="M2.5 12.5 21.5 4.5 14 21.5 11 13.5 2.5 12.5Z" />
    </svg>
  );
}
