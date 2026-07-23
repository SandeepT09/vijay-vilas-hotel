/**
 * Luxury Footer — single source of truth.
 * CMS-ready arrays; update this file to change footer content.
 */

import { HOTEL_CONTACT } from "@/data/contact";

export const FOOTER_BRAND = {
  name: "Vijay Vilas Luxury Hotel",
  tagline: "Where Every Stay Becomes a Celebration.",
  story:
    "A luxury retreat in Kannauj where heritage hospitality, refined spaces and genuine care compose every guest journey.",
} as const;

export const FOOTER_CTA = {
  headline: "Ready to Experience Vijay Vilas?",
  description:
    "Book your stay today and discover premium hospitality, elegant spaces and unforgettable moments.",
  primaryLabel: "Reserve Your Stay",
  secondaryLabel: "Explore Rooms",
  secondaryHref: "/rooms",
} as const;

export type FooterNavLink = {
  id: string;
  label: string;
  href: string;
};

export const exploreLinks: FooterNavLink[] = [
  { id: "home", label: "Home", href: "/" },
  { id: "rooms", label: "Rooms", href: "/rooms" },
  { id: "dining", label: "Dining", href: "/dining" },
  { id: "amenities", label: "Amenities", href: "/amenities" },
  { id: "gallery", label: "Gallery", href: "/gallery" },
  { id: "wedding", label: "Wedding", href: "/banquet" },
  { id: "contact", label: "Contact", href: "/#contact" },
];

export const experienceLinks: FooterNavLink[] = [
  { id: "luxury-rooms", label: "Luxury Rooms", href: "/rooms" },
  { id: "fine-dining", label: "Fine Dining", href: "/dining" },
  { id: "wedding-events", label: "Wedding Events", href: "/banquet" },
  { id: "corporate", label: "Corporate Meetings", href: "/banquet" },
  { id: "family", label: "Family Celebrations", href: "/banquet" },
  { id: "nearby", label: "Nearby Attractions", href: "/destination" },
];

export type FooterSocial = {
  id: string;
  label: string;
  href: string;
};

export const footerSocial: FooterSocial[] = [
  { id: "instagram", label: "Instagram", href: "https://instagram.com/" },
  { id: "facebook", label: "Facebook", href: "https://facebook.com/" },
  {
    id: "google",
    label: "Google Business",
    href: "https://www.google.com/maps/search/?api=1&query=Vijay+Vilas+Luxury+Hotel+Kannauj",
  },
  { id: "youtube", label: "YouTube", href: "https://youtube.com/" },
  { id: "linkedin", label: "LinkedIn", href: "https://linkedin.com/" },
];

export const footerContact = {
  addressLines: HOTEL_CONTACT.addressLines,
  phoneDisplay: HOTEL_CONTACT.phoneDisplay,
  phoneHref: HOTEL_CONTACT.phoneHref,
  phoneDigits: HOTEL_CONTACT.phoneDigits,
  email: HOTEL_CONTACT.email,
  emailHref: HOTEL_CONTACT.emailHref,
  hours: HOTEL_CONTACT.businessHours,
  checkIn: "Check-in · 2:00 PM",
  checkOut: "Check-out · 11:00 AM",
  mapsDirectionsUrl: HOTEL_CONTACT.mapsDirectionsUrl,
  whatsappHref: `https://wa.me/${HOTEL_CONTACT.phoneDigits}?text=${encodeURIComponent(
    `Hello ${HOTEL_CONTACT.name},\n\nI would like to reserve a stay.\n\nThank you.`
  )}`,
} as const;

export const FOOTER_NEWSLETTER = {
  heading: "Stay Inspired",
  description: "Occasional notes on offers, celebrations and Kannauj escapes.",
  placeholder: "Your email address",
  buttonLabel: "Subscribe",
  privacyNote: "We respect your inbox. Unsubscribe anytime. Privacy-first.",
  apiReady: true,
} as const;

export type LegalLink = {
  id: string;
  label: string;
  href: string;
};

export const legalLinks: LegalLink[] = [
  { id: "privacy", label: "Privacy Policy", href: "/privacy" },
  { id: "terms", label: "Terms & Conditions", href: "/terms" },
  { id: "cancellation", label: "Cancellation Policy", href: "/cancellation" },
  { id: "refund", label: "Refund Policy", href: "/refund" },
  { id: "accessibility", label: "Accessibility", href: "/accessibility" },
  { id: "cookies", label: "Cookies", href: "/cookies" },
];

export type PaymentMethod = {
  id: string;
  label: string;
};

export const paymentMethods: PaymentMethod[] = [
  { id: "visa", label: "Visa" },
  { id: "mastercard", label: "MasterCard" },
  { id: "upi", label: "UPI" },
  { id: "netbanking", label: "Net Banking" },
  { id: "cash", label: "Cash" },
];

export type Certification = {
  id: string;
  label: string;
};

export const certifications: Certification[] = [
  { id: "guest-choice", label: "Guest Choice" },
  { id: "premium", label: "Premium Hospitality" },
  { id: "verified", label: "Verified Business" },
  { id: "luxury", label: "Luxury Stay" },
];

export const FOOTER_COPYRIGHT = {
  tagline: "Crafted with passion for unforgettable hospitality.",
} as const;

export type QuickBarItem = {
  id: string;
  label: string;
  href: string;
  external?: boolean;
};

export const quickContactBar: QuickBarItem[] = [
  {
    id: "phone",
    label: "Phone",
    href: footerContact.phoneHref,
  },
  {
    id: "whatsapp",
    label: "WhatsApp Reservation",
    href: footerContact.whatsappHref,
    external: true,
  },
  {
    id: "directions",
    label: "Directions",
    href: footerContact.mapsDirectionsUrl,
    external: true,
  },
];
