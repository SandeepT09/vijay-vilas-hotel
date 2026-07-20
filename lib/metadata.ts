import type { Metadata } from "next";
import {
  SITE_LOCATION,
  SITE_NAME,
  SITE_TAGLINE,
  SITE_URL,
} from "./constants";

/**
 * Shared SEO metadata foundation.
 */
export const defaultMetadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${SITE_NAME} | Luxury Hotel in ${SITE_LOCATION}`,
    template: `%s | ${SITE_NAME}`,
  },
  description: `${SITE_NAME} — ${SITE_TAGLINE} Luxury rooms, fine dining, wedding banquets and genuine hospitality in Kannauj, Uttar Pradesh.`,
  keywords: [
    "Vijay Vilas Luxury Hotel",
    "luxury hotel Kannauj",
    "hotel in Kannauj",
    "banquet hall Kannauj",
    "wedding venue Kannauj",
    "fine dining Kannauj",
    "attar perfume capital hotel",
    "best hotel Uttar Pradesh",
    "GT Road Kannauj hotel",
  ],
  authors: [{ name: SITE_NAME }],
  creator: SITE_NAME,
  publisher: SITE_NAME,
  applicationName: SITE_NAME,
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: SITE_URL,
    siteName: SITE_NAME,
    title: `${SITE_NAME} | Luxury Hotel in ${SITE_LOCATION}`,
    description: `${SITE_TAGLINE} Premium rooms, dining and celebrations in Kannauj.`,
    images: [
      {
        url: "/og-image.svg",
        width: 1200,
        height: 630,
        alt: `${SITE_NAME} — ${SITE_LOCATION}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE_NAME} | ${SITE_LOCATION}`,
    description: `${SITE_TAGLINE} Premium luxury hospitality in Kannauj.`,
    images: ["/og-image.svg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: {
    canonical: SITE_URL,
  },
  category: "hospitality",
  icons: {
    icon: [
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/favicon.ico", sizes: "any" },
    ],
    apple: [{ url: "/apple-touch-icon.svg", sizes: "180x180" }],
  },
  manifest: "/site.webmanifest",
  other: {
    "geo.region": "IN-UP",
    "geo.placename": "Kannauj",
  },
};
