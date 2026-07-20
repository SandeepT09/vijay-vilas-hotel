/**
 * Hotel booking configuration.
 * WhatsApp number and room catalogue live here — never hardcode in UI.
 * Swap this module for an API client when a backend is introduced.
 */

export const HOTEL_CONFIG = {
  name: "Vijay Vilas Luxury Hotel",
  location: "Kannauj, Uttar Pradesh",
  /** Digits only, country code included — used for wa.me links */
  whatsappNumber:
    process.env.NEXT_PUBLIC_WHATSAPP_NUMBER?.replace(/\D/g, "") ||
    "918858502418",
  currency: "INR",
  locale: "en-IN",
} as const;

export type RoomTypeId =
  | "deluxe"
  | "luxury"
  | "executive"
  | "family-suite"
  | "event-booking"
  | "restaurant-reservation";

export type RoomType = {
  id: RoomTypeId;
  name: string;
  description: string;
  occupancy: string;
  /** Display-only placeholder rate */
  startingPrice: number;
  image: string;
  imageAlt: string;
};

export const ROOM_TYPES: RoomType[] = [
  {
    id: "deluxe",
    name: "Deluxe Room",
    description: "Refined comfort with elegant interiors and essential luxuries.",
    occupancy: "Up to 2 guests",
    startingPrice: 4499,
    image:
      "https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=1200&q=80",
    imageAlt: "Deluxe hotel room with warm lighting",
  },
  {
    id: "luxury",
    name: "Luxury Room",
    description: "Spacious sanctuary with premium bedding and curated details.",
    occupancy: "Up to 2 guests",
    startingPrice: 5999,
    image:
      "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?auto=format&fit=crop&w=1200&q=80",
    imageAlt: "Luxury hotel room with elegant décor",
  },
  {
    id: "executive",
    name: "Executive Room",
    description: "Designed for discerning travellers who value space and quiet.",
    occupancy: "Up to 3 guests",
    startingPrice: 7499,
    image:
      "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1200&q=80",
    imageAlt: "Executive suite with seating area",
  },
  {
    id: "family-suite",
    name: "Family Suite",
    description: "Expansive suite ideal for families seeking togetherness and ease.",
    occupancy: "Up to 4 guests",
    startingPrice: 9999,
    image:
      "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1200&q=80",
    imageAlt: "Family suite living space",
  },
  {
    id: "event-booking",
    name: "Event Booking",
    description:
      "Weddings, banquets and private celebrations crafted with dedicated event hospitality.",
    occupancy: "Custom capacity",
    startingPrice: 0,
    image: "/images/banquet/hall.png",
    imageAlt: "Elegant banquet hall for celebrations at Vijay Vilas",
  },
  {
    id: "restaurant-reservation",
    name: "Restaurant Reservation",
    description:
      "Reserve a table for breakfast, lunch, dinner or a private dining experience.",
    occupancy: "Table for guests",
    startingPrice: 0,
    image: "/images/dining/hero.png",
    imageAlt: "Fine dining restaurant at Vijay Vilas",
  },
];

export type OccasionId =
  | "none"
  | "birthday"
  | "anniversary"
  | "wedding"
  | "business";

export const OCCASIONS: { id: OccasionId; label: string }[] = [
  { id: "none", label: "None" },
  { id: "birthday", label: "Birthday" },
  { id: "anniversary", label: "Anniversary" },
  { id: "wedding", label: "Wedding" },
  { id: "business", label: "Business Stay" },
];

export function getRoomById(id: RoomTypeId): RoomType | undefined {
  return ROOM_TYPES.find((r) => r.id === id);
}

export function getOccasionLabel(id: OccasionId): string {
  return OCCASIONS.find((o) => o.id === id)?.label ?? "None";
}
