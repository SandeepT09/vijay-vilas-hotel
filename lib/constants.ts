/**
 * Site-wide constants for Vijay Vilas Luxury Hotel.
 * NAP details sync with data/contact.ts — update phone there first.
 */

import { HOTEL_CONTACT, socialLinks } from "@/data/contact";

export const SITE_NAME = "Vijay Vilas Luxury Hotel";
export const SITE_TAGLINE = "Where Every Stay Becomes a Celebration.";
export const SITE_LOCATION = "Kannauj, Uttar Pradesh";
export const SITE_ADDRESS = HOTEL_CONTACT.addressFull;
export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://vijayvilas.com";

export const SITE_PHONE = HOTEL_CONTACT.phoneDisplay;
export const SITE_PHONE_HREF = HOTEL_CONTACT.phoneHref;
export const SITE_EMAIL = HOTEL_CONTACT.email;
export const SITE_EMAIL_HREF = HOTEL_CONTACT.emailHref;

const socialById = Object.fromEntries(
  socialLinks.map((s) => [s.id, { label: s.label, href: s.href }])
);

export const SITE_SOCIAL = {
  instagram: socialById.instagram ?? {
    label: "Instagram",
    href: "https://instagram.com/",
  },
  facebook: socialById.facebook ?? {
    label: "Facebook",
    href: "https://facebook.com/",
  },
  maps: {
    label: "Google Maps",
    href: HOTEL_CONTACT.mapsDirectionsUrl,
  },
} as const;

/**
 * Desktop navigation — homepage anchors + dedicated experience routes.
 */
export const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Rooms", href: "/rooms" },
  { label: "Dining", href: "/dining" },
  { label: "Amenities", href: "/amenities" },
  { label: "Gallery", href: "/gallery" },
  { label: "Wedding", href: "/banquet" },
  { label: "Kannauj", href: "/destination" },
  { label: "Contact", href: "/#contact" },
] as const;

/** Full-screen mobile menu */
export const MOBILE_NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Rooms", href: "/rooms" },
  { label: "Dining", href: "/dining" },
  { label: "Amenities", href: "/amenities" },
  { label: "Gallery", href: "/gallery" },
  { label: "Wedding & Events", href: "/banquet" },
  { label: "Guest Stories", href: "/testimonials" },
  { label: "Discover Kannauj", href: "/destination" },
  { label: "Contact", href: "/#contact" },
] as const;

export const CTA_LABEL = "Reserve Your Stay";

export const TOPBAR_ANNOUNCEMENT = "★★★★★ Luxury Stay in Kannauj";

export const BREAKPOINTS = {
  mobile: 0,
  tablet: 768,
  laptop: 1024,
  desktop: 1280,
  ultraWide: 1536,
} as const;
