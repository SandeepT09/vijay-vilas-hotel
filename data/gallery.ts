/**
 * Journey Through Vijay Vilas — gallery data.
 * Add / remove images here only — UI updates automatically.
 */

export type GalleryCategory =
  | "All"
  | "Exterior"
  | "Lobby"
  | "Rooms"
  | "Restaurant"
  | "Banquet"
  | "Events"
  | "Amenities"
  | "Celebrations";

export type GalleryItem = {
  id: number;
  title: string;
  category: Exclude<GalleryCategory, "All">;
  image: string;
  featured: boolean;
  description: string;
  /** Optional layout hint — auto-varied when omitted */
  layout?: "hero" | "portrait" | "landscape" | "panorama" | "square";
};

export type GalleryTimelineStep = {
  id: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
};

export const GALLERY_COPY = {
  eyebrow: "Photography",
  headline: "Journey Through Vijay Vilas",
  subheading:
    "Explore the spaces, celebrations and unforgettable moments that define our hospitality.",
  intro: [
    "Every corner tells a story.",
    "From elegant interiors and luxurious rooms to unforgettable celebrations and warm hospitality, every photograph captures the experience waiting for you.",
  ],
  quote: "Luxury is best experienced, not described.",
} as const;

export const GALLERY_FILTERS: GalleryCategory[] = [
  "All",
  "Exterior",
  "Lobby",
  "Rooms",
  "Restaurant",
  "Banquet",
  "Events",
  "Amenities",
  "Celebrations",
];

/** Primary gallery catalogue — grow freely */
export const gallery: GalleryItem[] = [
  {
    id: 1,
    title: "Grand Arrival",
    category: "Exterior",
    image: "/images/gallery/exterior-1.png",
    featured: true,
    description:
      "First impressions framed by architecture, light and quiet presence.",
    layout: "hero",
  },
  {
    id: 2,
    title: "Evening Facade",
    category: "Exterior",
    image: "/images/gallery/exterior-2.png",
    featured: false,
    description: "Warm tones settle across the hotel as day becomes evening.",
    layout: "landscape",
  },
  {
    id: 3,
    title: "Welcome Threshold",
    category: "Lobby",
    image: "/images/gallery/lobby-1.png",
    featured: false,
    description: "A composed entrance where hospitality begins with calm.",
    layout: "portrait",
  },
  {
    id: 4,
    title: "Ornate Ceiling",
    category: "Lobby",
    image: "/images/gallery/lobby-2.png",
    featured: true,
    description: "Crafted details overhead—an invitation to look upward.",
    layout: "panorama",
  },
  {
    id: 5,
    title: "Reception Glow",
    category: "Lobby",
    image: "/images/gallery/lobby-3.png",
    featured: false,
    description: "Attentive welcome in soft light and refined materials.",
  },
  {
    id: 6,
    title: "Restful Sanctuary",
    category: "Rooms",
    image: "/images/gallery/rooms-1.png",
    featured: false,
    description: "Rooms composed for restoration—texture, quiet and ease.",
    layout: "portrait",
  },
  {
    id: 7,
    title: "Luxury Suite Light",
    category: "Rooms",
    image: "/images/gallery/rooms-2.png",
    featured: true,
    description: "Sunlit serenity across premium bedding and calm tones.",
    layout: "hero",
  },
  {
    id: 8,
    title: "Deluxe Comfort",
    category: "Rooms",
    image: "/images/gallery/rooms-3.png",
    featured: false,
    description: "Thoughtful proportions for rest after a day of travel.",
  },
  {
    id: 9,
    title: "Executive Quiet",
    category: "Rooms",
    image: "/images/gallery/rooms-4.png",
    featured: false,
    description: "Space for focus and unwinding in equal measure.",
    layout: "landscape",
  },
  {
    id: 10,
    title: "Culinary Ambience",
    category: "Restaurant",
    image: "/images/gallery/restaurant-1.png",
    featured: false,
    description: "Tables set for conversations that linger past the last course.",
  },
  {
    id: 11,
    title: "Evening Service",
    category: "Restaurant",
    image: "/images/gallery/restaurant-2.png",
    featured: true,
    description: "Dinner hours wrapped in composure and warm hospitality.",
    layout: "panorama",
  },
  {
    id: 12,
    title: "Family Table",
    category: "Restaurant",
    image: "/images/gallery/restaurant-3.png",
    featured: false,
    description: "Generous dining for gatherings of every generation.",
  },
  {
    id: 13,
    title: "Grand Hall",
    category: "Banquet",
    image: "/images/gallery/banquet-1.png",
    featured: true,
    description: "Volumes of light and ceremony ready for life’s milestones.",
    layout: "hero",
  },
  {
    id: 14,
    title: "Celebration Interiors",
    category: "Banquet",
    image: "/images/gallery/banquet-2.png",
    featured: false,
    description: "Ornate ceilings and luminous volume for grand evenings.",
    layout: "portrait",
  },
  {
    id: 15,
    title: "Event Atmosphere",
    category: "Events",
    image: "/images/gallery/events-1.png",
    featured: false,
    description: "Spaces that adapt from conference composure to festivity.",
  },
  {
    id: 16,
    title: "Gathering Light",
    category: "Events",
    image: "/images/gallery/events-2.png",
    featured: false,
    description: "Moments staged with intention, warmth and flow.",
    layout: "landscape",
  },
  {
    id: 17,
    title: "Guest Comforts",
    category: "Amenities",
    image: "/images/gallery/amenities-1.png",
    featured: false,
    description: "Everyday luxuries that make a stay feel effortless.",
  },
  {
    id: 18,
    title: "Arrival Ease",
    category: "Amenities",
    image: "/images/gallery/amenities-2.png",
    featured: false,
    description: "Practical hospitality framed with the same care as design.",
  },
  {
    id: 19,
    title: "Together Again",
    category: "Celebrations",
    image: "/images/gallery/celebrations-1.png",
    featured: true,
    description: "Family reunions and joyful milestones held with grace.",
    layout: "hero",
  },
  {
    id: 20,
    title: "Festive Glow",
    category: "Celebrations",
    image: "/images/gallery/celebrations-2.png",
    featured: false,
    description: "Celebrations illuminated by detail and heartfelt hosting.",
  },
  {
    id: 21,
    title: "Garden Approach",
    category: "Exterior",
    image: "/images/gallery/exterior-3.png",
    featured: false,
    description: "Open-air presence around the property’s quiet edges.",
    layout: "panorama",
  },
];

/** Apple-style horizontal strip — subset or custom sequence */
export const galleryHorizontal: GalleryItem[] = [
  gallery[0],
  gallery[3],
  gallery[6],
  gallery[10],
  gallery[12],
  gallery[18],
  gallery[1],
  gallery[9],
].filter(Boolean) as GalleryItem[];

export const galleryTimeline: GalleryTimelineStep[] = [
  {
    id: "arrival",
    title: "Arrival",
    description: "The first frame—architecture, welcome and anticipation.",
    image: "/images/gallery/exterior-1.png",
    imageAlt: "Hotel exterior upon arrival",
  },
  {
    id: "lobby",
    title: "Lobby",
    description: "A composed threshold of light, texture and gracious service.",
    image: "/images/gallery/lobby-1.png",
    imageAlt: "Hotel lobby interior",
  },
  {
    id: "rooms",
    title: "Rooms",
    description: "Private sanctuaries designed for deep rest and quiet luxury.",
    image: "/images/gallery/rooms-2.png",
    imageAlt: "Luxury guest room",
  },
  {
    id: "dining",
    title: "Dining",
    description: "Tables where flavour, ambience and conversation converge.",
    image: "/images/gallery/restaurant-1.png",
    imageAlt: "Restaurant dining ambience",
  },
  {
    id: "celebrations",
    title: "Celebrations",
    description: "Halls ready for vows, gatherings and lasting memories.",
    image: "/images/gallery/banquet-1.png",
    imageAlt: "Celebration banquet hall",
  },
  {
    id: "departure",
    title: "Departure",
    description: "A final glance—carrying the experience beyond the gates.",
    image: "/images/gallery/exterior-2.png",
    imageAlt: "Hotel exterior at departure",
  },
];

export function filterGallery(
  items: GalleryItem[],
  category: GalleryCategory
): GalleryItem[] {
  if (category === "All") return items;
  return items.filter((item) => item.category === category);
}

/**
 * Insert a cinematic banner slot every `interval` images.
 */
export function withFeaturedBanners(
  items: GalleryItem[],
  interval = 6
): Array<{ type: "item"; item: GalleryItem } | { type: "banner"; item: GalleryItem }> {
  return items.map((item, index) =>
    (index + 1) % interval === 0
      ? { type: "banner" as const, item }
      : { type: "item" as const, item }
  );
}

/** Deterministic layout variety from index — no JSX hardcoding */
export function getLayoutVariant(
  index: number,
  item: GalleryItem
): "large" | "tall" | "wide" | "standard" | "feature" {
  if (item.layout === "hero" || item.layout === "panorama") return "wide";
  if (item.layout === "portrait") return "tall";
  const pattern = index % 7;
  if (pattern === 0) return "large";
  if (pattern === 2 || pattern === 5) return "tall";
  if (pattern === 3) return "wide";
  if (pattern === 4) return "feature";
  return "standard";
}
