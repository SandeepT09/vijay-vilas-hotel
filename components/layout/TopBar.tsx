"use client";

import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  SITE_ADDRESS,
  SITE_EMAIL,
  SITE_EMAIL_HREF,
  SITE_LOCATION,
  SITE_NAME,
  SITE_PHONE,
  SITE_PHONE_HREF,
  SITE_SOCIAL,
  TOPBAR_ANNOUNCEMENT,
} from "@/lib/constants";
import { Container } from "@/components/common/Container";
import {
  FacebookIcon,
  InstagramIcon,
} from "@/components/layout/SocialIcons";
import { cn } from "@/lib/utils";

type TopBarProps = {
  visible: boolean;
  className?: string;
};

/**
 * Thin announcement / contact strip.
 * Hides on scroll down, reappears on scroll up.
 */
export function TopBar({ visible, className }: TopBarProps) {
  const reduceMotion = useReducedMotion();

  return (
    <AnimatePresence initial={false}>
      {visible && (
        <motion.div
          role="region"
          aria-label="Hotel contact information"
          className={cn(
            "relative z-[48] border-b border-gold/15 bg-dark text-white",
            className
          )}
          initial={reduceMotion ? false : { height: 0, opacity: 0 }}
          animate={{ height: "auto", opacity: 1 }}
          exit={reduceMotion ? undefined : { height: 0, opacity: 0 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        >
          <Container>
            <div className="flex h-[var(--topbar-height)] items-center justify-between gap-4 overflow-hidden text-[0.65rem] font-medium tracking-[0.04em]">
              <p className="truncate text-gold">{TOPBAR_ANNOUNCEMENT}</p>

              <div className="hidden items-center gap-5 tablet:flex">
                <a
                  href={SITE_PHONE_HREF}
                  className="inline-flex items-center gap-1.5 text-white/70 transition-colors hover:text-gold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
                >
                  <Phone className="size-3" aria-hidden />
                  <span>{SITE_PHONE}</span>
                </a>
                <a
                  href={SITE_EMAIL_HREF}
                  className="hidden items-center gap-1.5 text-white/70 transition-colors hover:text-gold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold laptop:inline-flex"
                >
                  <Mail className="size-3" aria-hidden />
                  <span>{SITE_EMAIL}</span>
                </a>
                <span className="hidden items-center gap-1.5 text-white/55 desktop:inline-flex">
                  <MapPin className="size-3" aria-hidden />
                  <span>{SITE_LOCATION}</span>
                </span>
              </div>

              <div className="flex items-center gap-2">
                <SocialIcon
                  href={SITE_SOCIAL.instagram.href}
                  label={SITE_SOCIAL.instagram.label}
                >
                  <InstagramIcon className="size-3.5" />
                </SocialIcon>
                <SocialIcon
                  href={SITE_SOCIAL.facebook.href}
                  label={SITE_SOCIAL.facebook.label}
                >
                  <FacebookIcon className="size-3.5" />
                </SocialIcon>
                <SocialIcon
                  href={SITE_SOCIAL.maps.href}
                  label={SITE_SOCIAL.maps.label}
                >
                  <MapPin className="size-3.5" />
                </SocialIcon>
              </div>
            </div>
          </Container>

          {/* Visually hidden extras for SR context */}
          <span className="sr-only">
            {SITE_NAME}, {SITE_ADDRESS}
          </span>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function SocialIcon({
  href,
  label,
  children,
}: {
  href: string;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="inline-flex size-7 items-center justify-center rounded-full text-white/60 transition-colors hover:bg-white/10 hover:text-gold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
    >
      {children}
    </Link>
  );
}
