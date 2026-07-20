"use client";

import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  CTA_LABEL,
  MOBILE_NAV_LINKS,
  SITE_ADDRESS,
  SITE_EMAIL,
  SITE_EMAIL_HREF,
  SITE_NAME,
  SITE_PHONE,
  SITE_PHONE_HREF,
  SITE_SOCIAL,
} from "@/lib/constants";
import { NavLink } from "@/components/layout/NavLink";
import { ReserveButton } from "@/components/layout/ReserveButton";
import {
  FacebookIcon,
  InstagramIcon,
} from "@/components/layout/SocialIcons";
import { useFocusTrap } from "@/hooks/useFocusTrap";
import { cn } from "@/lib/utils";
import { luxuryEase } from "@/lib/motion";

type MobileMenuProps = {
  open: boolean;
  onClose: () => void;
  onReserve: () => void;
};

/**
 * Cinematic fullscreen mobile menu — fade, blur, scale, stagger text reveal.
 * Not a side drawer.
 */
export function MobileMenu({ open, onClose, onReserve }: MobileMenuProps) {
  const reduceMotion = useReducedMotion();
  const trapRef = useFocusTrap(open);
  const year = new Date().getFullYear();

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          ref={trapRef}
          id="mobile-menu"
          role="dialog"
          aria-modal="true"
          aria-label="Main menu"
          className="fixed inset-0 z-[55] flex flex-col overflow-y-auto overscroll-contain laptop:hidden"
          initial={reduceMotion ? false : { opacity: 0, scale: 1.02 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={reduceMotion ? undefined : { opacity: 0, scale: 0.98 }}
          transition={{ duration: 0.5, ease: luxuryEase }}
          onClick={(e) => {
            if (e.target === e.currentTarget) onClose();
          }}
        >
          {/* Atmospheric dark canvas */}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 bg-dark"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_20%_0%,rgba(199,169,107,0.18),transparent_50%),radial-gradient(ellipse_at_80%_100%,rgba(164,124,72,0.12),transparent_45%)]"
          />

          <div className="relative z-10 flex min-h-full flex-col px-6 pb-10 pt-24">
            <nav aria-label="Mobile" className="mx-auto flex w-full max-w-lg flex-1 flex-col justify-center">
              <ul className="flex flex-col items-center gap-1 text-center">
                {MOBILE_NAV_LINKS.map((link, i) => (
                  <motion.li
                    key={link.href}
                    initial={
                      reduceMotion ? false : { opacity: 0, y: 28 }
                    }
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      delay: 0.06 + i * 0.045,
                      duration: 0.55,
                      ease: luxuryEase,
                    }}
                    className="overflow-hidden"
                  >
                    <NavLink
                      href={link.href}
                      size="mobile"
                      onNavigate={onClose}
                    >
                      {link.label}
                    </NavLink>
                  </motion.li>
                ))}
              </ul>

              <motion.div
                className="mt-10 flex justify-center"
                initial={reduceMotion ? false : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  delay: 0.06 + MOBILE_NAV_LINKS.length * 0.045,
                  duration: 0.5,
                  ease: luxuryEase,
                }}
              >
                <ReserveButton
                  onDark
                  size="lg"
                  onClick={() => {
                    onClose();
                    onReserve();
                  }}
                />
              </motion.div>
            </nav>

            {/* Bottom meta */}
            <motion.div
              className="mx-auto mt-12 w-full max-w-lg border-t border-white/10 pt-8"
              initial={reduceMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.45, duration: 0.5, ease: luxuryEase }}
            >
              <div className="flex flex-col items-center gap-3 text-center text-small text-white/55">
                <a
                  href={SITE_PHONE_HREF}
                  className="inline-flex items-center gap-2 transition-colors hover:text-gold"
                >
                  <Phone className="size-3.5" aria-hidden />
                  {SITE_PHONE}
                </a>
                <a
                  href={SITE_EMAIL_HREF}
                  className="inline-flex items-center gap-2 transition-colors hover:text-gold"
                >
                  <Mail className="size-3.5" aria-hidden />
                  {SITE_EMAIL}
                </a>
                <p className="inline-flex items-center gap-2">
                  <MapPin className="size-3.5" aria-hidden />
                  {SITE_ADDRESS}
                </p>
              </div>

              <div className="mt-5 flex items-center justify-center gap-3">
                <Social
                  href={SITE_SOCIAL.instagram.href}
                  label={SITE_SOCIAL.instagram.label}
                >
                  <InstagramIcon className="size-4" />
                </Social>
                <Social
                  href={SITE_SOCIAL.facebook.href}
                  label={SITE_SOCIAL.facebook.label}
                >
                  <FacebookIcon className="size-4" />
                </Social>
                <Social href={SITE_SOCIAL.maps.href} label={SITE_SOCIAL.maps.label}>
                  <MapPin className="size-4" />
                </Social>
              </div>

              <p className="mt-6 text-center text-caption normal-case tracking-normal text-white/35">
                © {year} {SITE_NAME}
              </p>

              <p className="sr-only">{CTA_LABEL} is available above.</p>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function Social({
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
      className={cn(
        "inline-flex size-10 items-center justify-center rounded-full border border-white/15 text-white/70",
        "transition-colors hover:border-gold/40 hover:text-gold",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
      )}
    >
      {children}
    </Link>
  );
}
