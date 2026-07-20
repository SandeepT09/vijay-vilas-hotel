import type { RoomTypeId } from "@/config/hotel";

/**
 * Luxury Rooms showcase data.
 * Add images to each room's `images` array — layout adapts automatically.
 */

export type RoomAmenityId =
  | "wifi"
  | "ac"
  | "tv"
  | "room-service"
  | "breakfast"
  | "parking"
  | "reception"
  | "power"
  | "elevator"
  | "restaurant";

export type RoomFeatureId =
  | "king-bed"
  | "premium-linen"
  | "luxury-bath"
  | "work-desk"
  | "wardrobe"
  | "tea-coffee"
  | "balcony"
  | "living-area"
  | "sofa"
  | "mini-fridge";

export type RoomImage = {
  src: string;
  alt: string;
};

export type Room = {
  id: number;
  slug: RoomTypeId;
  name: string;
  tag?: string;
  story: string;
  description: string;
  priceLabel: string;
  priceFrom: number;
  occupancy: string;
  size: string;
  beds: string;
  view: string;
  amenities: RoomAmenityId[];
  features: RoomFeatureId[];
  details: { label: string; value: string }[];
  images: RoomImage[];
};

export const ROOM_AMENITY_LABELS: Record<RoomAmenityId, string> = {
  wifi: "Free WiFi",
  ac: "Air Conditioning",
  tv: "Smart TV",
  "room-service": "Room Service",
  breakfast: "Breakfast",
  parking: "Parking",
  reception: "24×7 Reception",
  power: "Power Backup",
  elevator: "Elevator",
  restaurant: "Restaurant",
};

export const ROOM_FEATURE_LABELS: Record<RoomFeatureId, string> = {
  "king-bed": "King Bed",
  "premium-linen": "Premium Linen",
  "luxury-bath": "Luxury Bathroom",
  "work-desk": "Work Desk",
  wardrobe: "Wardrobe",
  "tea-coffee": "Tea / Coffee",
  balcony: "Balcony",
  "living-area": "Living Area",
  sofa: "Sofa Seating",
  "mini-fridge": "Mini Fridge",
};

export const rooms: Room[] = [
  {
    id: 1,
    slug: "deluxe",
    name: "Deluxe Room",
    tag: "Most Popular",
    story:
      "Designed with calming interiors, elegant furnishings and modern amenities, the Deluxe Room offers the perfect balance of comfort and sophistication for business and leisure travellers alike.",
    description:
      "A refined sanctuary where warm light, soft textures and thoughtful details invite you to unwind the moment you arrive.",
    priceLabel: "Starting From ₹4,499",
    priceFrom: 4499,
    occupancy: "2 Guests",
    size: "350 sq.ft",
    beds: "King Bed",
    view: "City View",
    amenities: [
      "wifi",
      "ac",
      "tv",
      "room-service",
      "breakfast",
      "parking",
      "reception",
      "power",
    ],
    features: [
      "king-bed",
      "premium-linen",
      "luxury-bath",
      "work-desk",
      "wardrobe",
      "tea-coffee",
    ],
    details: [
      { label: "Occupancy", value: "2 Guests" },
      { label: "Bed", value: "King Bed" },
      { label: "Size", value: "350 sq.ft" },
      { label: "View", value: "City View" },
      { label: "WiFi", value: "Complimentary" },
      { label: "Climate", value: "Air Conditioning" },
      { label: "Service", value: "Room Service" },
      { label: "Entertainment", value: "Smart TV" },
      { label: "Dining", value: "Breakfast available" },
    ],
    images: [
      {
        src: "/images/rooms/deluxe-1.png",
        alt: "Deluxe Room with elegant bedding and warm accents",
      },
      {
        src: "/images/rooms/deluxe-2.png",
        alt: "Deluxe Room ambience inspired by hotel architecture",
      },
      {
        src: "/images/rooms/deluxe-3.png",
        alt: "Deluxe Room stay atmosphere at Vijay Vilas",
      },
    ],
  },
  {
    id: 2,
    slug: "luxury",
    name: "Luxury Room",
    tag: "Guest Favourite",
    story:
      "Step into a space composed for quiet indulgence—where premium linens, curated décor and generous proportions create an atmosphere of effortless luxury from dusk until dawn.",
    description:
      "An elevated retreat crafted for travellers who appreciate finer details and unhurried comfort.",
    priceLabel: "Starting From ₹5,999",
    priceFrom: 5999,
    occupancy: "2 Guests",
    size: "420 sq.ft",
    beds: "King Bed",
    view: "Garden / Courtyard",
    amenities: [
      "wifi",
      "ac",
      "tv",
      "room-service",
      "breakfast",
      "parking",
      "reception",
      "elevator",
      "restaurant",
    ],
    features: [
      "king-bed",
      "premium-linen",
      "luxury-bath",
      "work-desk",
      "wardrobe",
      "tea-coffee",
      "mini-fridge",
    ],
    details: [
      { label: "Occupancy", value: "2 Guests" },
      { label: "Bed", value: "King Bed" },
      { label: "Size", value: "420 sq.ft" },
      { label: "View", value: "Garden / Courtyard" },
      { label: "WiFi", value: "Complimentary" },
      { label: "Climate", value: "Air Conditioning" },
      { label: "Service", value: "Room Service" },
      { label: "Entertainment", value: "Smart TV" },
      { label: "Dining", value: "Breakfast available" },
    ],
    images: [
      {
        src: "/images/rooms/luxury-1.png",
        alt: "Luxury Room interior with refined finishes",
      },
      {
        src: "/images/rooms/luxury-2.png",
        alt: "Luxury Room design detail at Vijay Vilas",
      },
      {
        src: "/images/rooms/luxury-3.png",
        alt: "Luxury Room hospitality atmosphere",
      },
    ],
  },
  {
    id: 3,
    slug: "executive",
    name: "Executive Room",
    tag: "Business Choice",
    story:
      "Tailored for discerning professionals, the Executive Room pairs a composed workspace with restorative calm—so every meeting day begins and ends in quiet elegance.",
    description:
      "Spacious, serene and purposefully appointed for travellers who move between business and rest with ease.",
    priceLabel: "Starting From ₹7,499",
    priceFrom: 7499,
    occupancy: "3 Guests",
    size: "480 sq.ft",
    beds: "King Bed + Sofa",
    view: "City / Roadside",
    amenities: [
      "wifi",
      "ac",
      "tv",
      "room-service",
      "breakfast",
      "parking",
      "reception",
      "power",
      "elevator",
      "restaurant",
    ],
    features: [
      "king-bed",
      "premium-linen",
      "luxury-bath",
      "work-desk",
      "wardrobe",
      "tea-coffee",
      "sofa",
      "mini-fridge",
    ],
    details: [
      { label: "Occupancy", value: "3 Guests" },
      { label: "Bed", value: "King Bed + Sofa" },
      { label: "Size", value: "480 sq.ft" },
      { label: "View", value: "City / Roadside" },
      { label: "WiFi", value: "High-Speed" },
      { label: "Climate", value: "Air Conditioning" },
      { label: "Service", value: "Priority Room Service" },
      { label: "Entertainment", value: "Smart TV" },
      { label: "Dining", value: "Breakfast available" },
    ],
    images: [
      {
        src: "/images/rooms/executive-1.png",
        alt: "Executive Room with workspace comfort",
      },
      {
        src: "/images/rooms/executive-2.png",
        alt: "Executive Room setting at Vijay Vilas",
      },
      {
        src: "/images/rooms/executive-3.png",
        alt: "Executive Room architectural ambience",
      },
    ],
  },
  {
    id: 4,
    slug: "family-suite",
    name: "Family Suite",
    tag: "Ideal for Families",
    story:
      "Generously scaled for togetherness, the Family Suite invites shared laughter and quiet evenings alike—thoughtful zones for rest, play and connection under one elegant roof.",
    description:
      "An expansive suite where families find space to gather, unwind and create lasting memories together.",
    priceLabel: "Starting From ₹9,999",
    priceFrom: 9999,
    occupancy: "4 Guests",
    size: "650 sq.ft",
    beds: "King + Twin Options",
    view: "Open / Courtyard",
    amenities: [
      "wifi",
      "ac",
      "tv",
      "room-service",
      "breakfast",
      "parking",
      "reception",
      "power",
      "elevator",
      "restaurant",
    ],
    features: [
      "king-bed",
      "premium-linen",
      "luxury-bath",
      "work-desk",
      "wardrobe",
      "tea-coffee",
      "living-area",
      "sofa",
      "mini-fridge",
    ],
    details: [
      { label: "Occupancy", value: "4 Guests" },
      { label: "Bed", value: "King + Twin Options" },
      { label: "Size", value: "650 sq.ft" },
      { label: "View", value: "Open / Courtyard" },
      { label: "WiFi", value: "Complimentary" },
      { label: "Climate", value: "Air Conditioning" },
      { label: "Service", value: "Room Service" },
      { label: "Entertainment", value: "Smart TV" },
      { label: "Dining", value: "Breakfast available" },
    ],
    images: [
      {
        src: "/images/rooms/family-1.png",
        alt: "Family Suite living comfort",
      },
      {
        src: "/images/rooms/family-2.png",
        alt: "Family Suite hospitality atmosphere",
      },
      {
        src: "/images/rooms/family-3.png",
        alt: "Family Suite stay at Vijay Vilas",
      },
    ],
  },
];

export function getRoomBySlug(slug: RoomTypeId): Room | undefined {
  return rooms.find((r) => r.slug === slug);
}
