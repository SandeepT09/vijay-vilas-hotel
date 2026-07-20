/**
 * Signature Amenities data.
 * Add / remove items here — UI updates automatically.
 */

export type AmenityCategory =
  | "All"
  | "Accommodation"
  | "Dining"
  | "Events"
  | "Service"
  | "Facility"
  | "Corporate"
  | "Travel"
  | "Connectivity"
  | "Hospitality"
  | "Comfort"
  | "Celebrations";

export type AmenityIconId =
  | "bed"
  | "dining"
  | "banquet"
  | "wifi"
  | "parking"
  | "reception"
  | "room-service"
  | "power"
  | "airport"
  | "business"
  | "wedding"
  | "family";

export type Amenity = {
  id: number;
  title: string;
  icon: AmenityIconId;
  description: string;
  image: string;
  imageAlt: string;
  category: Exclude<AmenityCategory, "All">;
};

/** Filter tabs shown in UI (subset of categories) */
export const AMENITY_FILTERS: AmenityCategory[] = [
  "All",
  "Accommodation",
  "Dining",
  "Events",
  "Service",
  "Facility",
  "Corporate",
  "Travel",
];

export const amenities: Amenity[] = [
  {
    id: 1,
    title: "Luxury Rooms",
    icon: "bed",
    description:
      "Thoughtfully designed rooms where contemporary elegance and restorative comfort create the perfect place to rest.",
    image: "/images/amenities/rooms.png",
    imageAlt: "Luxury guest room at Vijay Vilas",
    category: "Accommodation",
  },
  {
    id: 2,
    title: "Multi Cuisine Restaurant",
    icon: "dining",
    description:
      "A refined dining experience featuring carefully prepared dishes crafted for every palate and occasion.",
    image: "/images/amenities/dining.png",
    imageAlt: "Fine dining atmosphere at the hotel",
    category: "Dining",
  },
  {
    id: 3,
    title: "Grand Banquet Hall",
    icon: "banquet",
    description:
      "Elegant event spaces designed for weddings, celebrations and gatherings that deserve a memorable setting.",
    image: "/images/amenities/banquet.png",
    imageAlt: "Grand banquet and event interiors",
    category: "Events",
  },
  {
    id: 4,
    title: "High-Speed WiFi",
    icon: "wifi",
    description:
      "Seamless connectivity throughout the property—so work, streaming and staying in touch feel effortless.",
    image: "/images/amenities/wifi.png",
    imageAlt: "Modern hotel connectivity and comfort",
    category: "Connectivity",
  },
  {
    id: 5,
    title: "Free Parking",
    icon: "parking",
    description:
      "Complimentary on-site parking for a smooth arrival and a stay free from unnecessary concerns.",
    image: "/images/amenities/parking.png",
    imageAlt: "Hotel entrance and arrival experience",
    category: "Facility",
  },
  {
    id: 6,
    title: "24×7 Front Desk",
    icon: "reception",
    description:
      "Warm, attentive assistance around the clock—because true hospitality never keeps office hours.",
    image: "/images/amenities/reception.png",
    imageAlt: "Front desk hospitality at Vijay Vilas",
    category: "Service",
  },
  {
    id: 7,
    title: "Room Service",
    icon: "room-service",
    description:
      "Discreet in-room dining whenever you desire—comfort delivered with grace to your private sanctuary.",
    image: "/images/amenities/room-service.png",
    imageAlt: "In-room hospitality and comfort",
    category: "Hospitality",
  },
  {
    id: 8,
    title: "Power Backup",
    icon: "power",
    description:
      "Uninterrupted comfort with reliable power backup, ensuring your stay remains serene at all times.",
    image: "/images/amenities/power.png",
    imageAlt: "Reliable comfort and hotel infrastructure",
    category: "Comfort",
  },
  {
    id: 9,
    title: "Airport Pickup",
    icon: "airport",
    description:
      "Travel made graceful with arranged airport transfers—arrive and depart with quiet ease.",
    image: "/images/amenities/airport.png",
    imageAlt: "Travel convenience and hotel arrival",
    category: "Travel",
  },
  {
    id: 10,
    title: "Business Events",
    icon: "business",
    description:
      "Polished venues and attentive support for meetings, conferences and professional gatherings.",
    image: "/images/amenities/business.png",
    imageAlt: "Business event spaces at the hotel",
    category: "Corporate",
  },
  {
    id: 11,
    title: "Wedding Celebrations",
    icon: "wedding",
    description:
      "A romantic canvas for vows and festivities—where every celebration feels timeless and personal.",
    image: "/images/amenities/wedding.png",
    imageAlt: "Wedding celebration venue ambience",
    category: "Events",
  },
  {
    id: 12,
    title: "Family Gatherings",
    icon: "family",
    description:
      "Spaces that welcome togetherness—birthdays, reunions and shared moments elevated with care.",
    image: "/images/amenities/family.png",
    imageAlt: "Family gathering hospitality",
    category: "Celebrations",
  },
];

export const AMENITY_QUOTE = "Luxury is found in the details.";

export const AMENITY_STATS = [
  { id: "rooms", label: "Luxury Rooms", value: 48, suffix: "+" },
  { id: "amenities", label: "Premium Amenities", value: 20, suffix: "+" },
  { id: "satisfaction", label: "Guest Satisfaction", value: 98, suffix: "%" },
  { id: "service", label: "24×7 Service", value: 24, suffix: "/7" },
] as const;

export function filterAmenities(
  list: Amenity[],
  category: AmenityCategory
): Amenity[] {
  if (category === "All") return list;
  return list.filter((a) => a.category === category);
}
