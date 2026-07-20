/**
 * Hero section content & media configuration.
 * Swap image URLs / enable video without touching component code.
 */

export const HERO_HEADLINE = {
  lineOne: "Luxury Redefined",
  lineTwo: "Experience Royal Comfort in Kannauj",
} as const;

export const HERO_SUBTITLE =
  "Elegant rooms, exceptional hospitality, fine dining, unforgettable celebrations and personalized service—all under one roof.";

export const HERO_EYEBROW = "Vijay Vilas Luxury Hotel · Kannauj";

/** Slideshow interval (ms) — 6–8s range */
export const HERO_SLIDE_INTERVAL = 7000;

/**
 * High-quality Unsplash hospitality imagery (remote, optimized via next/image).
 * Replace with owned assets under /public/images/hero when available.
 */
export const HERO_IMAGES = [
  {
    src: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=2400&q=80",
    alt: "Luxurious hotel suite with elegant furnishings",
  },
  {
    src: "https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=2400&q=80",
    alt: "Premium hotel bedroom with soft ambient lighting",
  },
  {
    src: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=2400&q=80",
    alt: "Resort-style luxury pool and architecture at dusk",
  },
] as const;

/** Optional cinematic loop — leave empty to use images only */
export const HERO_VIDEO_SRC = "" as string;

export const HERO_TRUST_BADGES = [
  { label: "★★★★★ Guest Favourite" },
  { label: "Luxury Stay" },
  { label: "Family Friendly" },
  { label: "Best Value" },
  { label: "Award Winning Hospitality" },
] as const;

export const HERO_HIGHLIGHTS = [
  { label: "Premium Rooms", icon: "bed" },
  { label: "Multi Cuisine Restaurant", icon: "utensils" },
  { label: "Wedding & Banquet", icon: "sparkles" },
  { label: "Free Parking", icon: "parking" },
  { label: "High-Speed Wi-Fi", icon: "wifi" },
  { label: "24×7 Room Service", icon: "clock" },
] as const;

export const HERO_SOCIAL_PROOF = {
  label: "Trusted by Thousands of Guests",
  rating: "★★★★★",
} as const;

export const HERO_WEATHER = {
  city: "Kannauj",
  condition: "Clear Skies",
  temperature: "28°C",
} as const;
