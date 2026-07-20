/**
 * Discover Kannauj — destination experience data.
 * Add attractions freely — UI updates automatically.
 * Structured for future Google Maps + Weather API integration.
 */

export type AttractionCategory =
  | "All"
  | "Heritage"
  | "Perfume Industry"
  | "Temples"
  | "Local Food"
  | "Shopping"
  | "Family Attractions"
  | "Business District"
  | "Nature";

export type Attraction = {
  id: number;
  title: string;
  category: Exclude<AttractionCategory, "All">;
  distance: string;
  travelTime: string;
  description: string;
  image: string;
  featured: boolean;
};

export type MapPin = {
  id: string;
  label: string;
  type:
    | "hotel"
    | "attraction"
    | "restaurant"
    | "rail"
    | "bus"
    | "medical"
    | "fuel"
    | "airport";
  /** Relative position on placeholder map (0–100%) */
  x: number;
  y: number;
};

export type ItineraryStep = {
  id: string;
  title: string;
  time: string;
  description: string;
};

export type LocalExperience = {
  id: string;
  title: string;
  description: string;
  icon: "perfume" | "craft" | "cuisine" | "photo" | "shop" | "family";
};

export type TravelInfoItem = {
  id: string;
  label: string;
  value: string;
  hint?: string;
};

export const DESTINATION_COPY = {
  eyebrow: "Kannauj · Uttar Pradesh",
  headline: "Discover the Soul of Kannauj",
  subheading:
    "Stay at Vijay Vilas and explore one of India's oldest cities, celebrated for its timeless heritage, world-famous perfume traditions and warm hospitality.",
  story: [
    "Known as the Perfume Capital of India, Kannauj has preserved centuries of craftsmanship, culture and history.",
    "From traditional attar distilleries and historic temples to vibrant local markets, every journey offers a unique experience.",
    "Vijay Vilas Luxury Hotel places you close to the city's finest attractions while providing a luxurious retreat after every adventure.",
  ],
  hotelAddress: [
    "Vijay Nagar",
    "GT Road, Patel Nagar",
    "Saraimeera, Kannauj",
    "Uttar Pradesh",
  ],
  ctaHeadline: "Begin Your Kannauj Journey",
  ctaBody:
    "Experience luxury accommodation while exploring one of India's most fascinating heritage destinations.",
  ctaButton: "Plan Your Stay",
} as const;

export const DESTINATION_HERO = {
  image: "/images/destination/hero.png",
  imageAlt: "Kannauj heritage and perfume culture atmosphere",
  overlayLabel: "Perfume Capital of India",
} as const;

export const ATTRACTION_FILTERS: AttractionCategory[] = [
  "All",
  "Heritage",
  "Perfume Industry",
  "Temples",
  "Local Food",
  "Shopping",
  "Family Attractions",
  "Business District",
  "Nature",
];

/** Attractions catalogue — grow freely */
export const attractions: Attraction[] = [
  {
    id: 1,
    title: "Traditional Attar Distillery",
    category: "Perfume Industry",
    distance: "2.4 km",
    travelTime: "8 min drive",
    description:
      "Witness centuries-old distillation—where flowers, woods and spices become liquid memory in the Perfume Capital of India.",
    image: "/images/destination/attar.png",
    featured: true,
  },
  {
    id: 2,
    title: "Historic City Heritage Walk",
    category: "Heritage",
    distance: "3.1 km",
    travelTime: "12 min drive",
    description:
      "Trace Kannauj’s layered past through lanes, monuments and stories that predate modern maps.",
    image: "/images/destination/heritage.png",
    featured: true,
  },
  {
    id: 3,
    title: "Temple Circuit",
    category: "Temples",
    distance: "4.0 km",
    travelTime: "15 min drive",
    description:
      "Quiet sanctuaries and living rituals—moments of devotion woven into the city’s daily rhythm.",
    image: "/images/destination/temple.png",
    featured: false,
  },
  {
    id: 4,
    title: "Local Flavour Trail",
    category: "Local Food",
    distance: "1.8 km",
    travelTime: "6 min drive",
    description:
      "Street classics and regional plates—taste Kannauj between perfume workshops and evening walks.",
    image: "/images/destination/food.png",
    featured: false,
  },
  {
    id: 5,
    title: "Craft & Attar Markets",
    category: "Shopping",
    distance: "2.8 km",
    travelTime: "10 min drive",
    description:
      "Bottles of attar, textiles and keepsakes—bring home a fragrance that remembers your journey.",
    image: "/images/destination/shopping.png",
    featured: false,
  },
  {
    id: 6,
    title: "Family Outing Spots",
    category: "Family Attractions",
    distance: "3.5 km",
    travelTime: "14 min drive",
    description:
      "Easy-paced attractions suited to children and elders—discovery without the rush.",
    image: "/images/destination/family.png",
    featured: false,
  },
  {
    id: 7,
    title: "Business District Access",
    category: "Business District",
    distance: "2.0 km",
    travelTime: "7 min drive",
    description:
      "Convenient reach for meetings and conferences—return to Vijay Vilas when the day softens.",
    image: "/images/destination/business.png",
    featured: false,
  },
  {
    id: 8,
    title: "Riverside & Open Skies",
    category: "Nature",
    distance: "5.2 km",
    travelTime: "18 min drive",
    description:
      "Pause by open water and evening light—a quieter frame for photography and reflection.",
    image: "/images/destination/nature.png",
    featured: false,
  },
];

/** Interactive map pins — future Google Maps markers */
export const mapPins: MapPin[] = [
  { id: "hotel", label: "Vijay Vilas Luxury Hotel", type: "hotel", x: 48, y: 52 },
  { id: "attar", label: "Attar Distillery", type: "attraction", x: 62, y: 38 },
  { id: "market", label: "Local Market", type: "attraction", x: 35, y: 42 },
  { id: "dining", label: "Local Restaurants", type: "restaurant", x: 55, y: 60 },
  { id: "rail", label: "Railway Station", type: "rail", x: 28, y: 68 },
  { id: "bus", label: "Bus Stand", type: "bus", x: 40, y: 72 },
  { id: "medical", label: "Medical Facilities", type: "medical", x: 70, y: 55 },
  { id: "fuel", label: "Fuel Station", type: "fuel", x: 22, y: 48 },
  { id: "airport", label: "Airport Route", type: "airport", x: 78, y: 28 },
];

export const dayItinerary: ItineraryStep[] = [
  {
    id: "breakfast",
    title: "Breakfast at Hotel",
    time: "Morning",
    description: "Begin with a gracious morning table at Vijay Vilas.",
  },
  {
    id: "distillery",
    title: "Visit Perfume Distillery",
    time: "Late Morning",
    description: "Step into the craft of attar—scent, steam and tradition.",
  },
  {
    id: "market",
    title: "Explore Local Market",
    time: "Midday",
    description: "Wander lanes of fragrance bottles and everyday colour.",
  },
  {
    id: "lunch",
    title: "Lunch",
    time: "Afternoon",
    description: "Pause for regional flavours—hotel dining or a local favourite.",
  },
  {
    id: "temple",
    title: "Temple Visit",
    time: "Late Afternoon",
    description: "A quieter hour among living rituals and heritage stone.",
  },
  {
    id: "relax",
    title: "Evening Relaxation",
    time: "Evening",
    description: "Return to your room—unwind before dinner.",
  },
  {
    id: "dinner",
    title: "Dinner at Vijay Vilas",
    time: "Night",
    description: "Close the day with refined hospitality at the hotel.",
  },
];

export const localExperiences: LocalExperience[] = [
  {
    id: "perfume",
    title: "Perfume Making",
    description: "Guided glimpses into distillation and the language of attar.",
    icon: "perfume",
  },
  {
    id: "crafts",
    title: "Traditional Crafts",
    description: "Meet makers whose skills travel quietly through generations.",
    icon: "craft",
  },
  {
    id: "cuisine",
    title: "Local Cuisine",
    description: "From hotel tables to street favourites—Kannauj on a plate.",
    icon: "cuisine",
  },
  {
    id: "photo",
    title: "Photography",
    description: "Heritage textures, markets and golden-hour exteriors.",
    icon: "photo",
  },
  {
    id: "shopping",
    title: "Shopping",
    description: "Attar, souvenirs and keepsakes worth packing carefully.",
    icon: "shop",
  },
  {
    id: "family",
    title: "Family Activities",
    description: "Gentle itineraries that welcome every generation.",
    icon: "family",
  },
];

export const travelInfo: TravelInfoItem[] = [
  {
    id: "drive",
    label: "Driving Time",
    value: "City centre ~10 min",
    hint: "GT Road access",
  },
  {
    id: "walk",
    label: "Walking Distance",
    value: "Local amenities nearby",
    hint: "Ask concierge for routes",
  },
  {
    id: "rail",
    label: "Nearest Railway Station",
    value: "Kannauj Railway Station",
    hint: "Approx. 15–20 min",
  },
  {
    id: "airport",
    label: "Nearest Airport",
    value: "Kanpur / Lucknow airports",
    hint: "Transfers on request",
  },
  {
    id: "emergency",
    label: "Emergency Services",
    value: "Hospitals & clinics nearby",
    hint: "Front desk assistance 24×7",
  },
  {
    id: "taxi",
    label: "Taxi Availability",
    value: "On-demand & hotel arranged",
    hint: "Future booking API ready",
  },
];

/** Weather placeholder — swap with live API later */
export const WEATHER_PLACEHOLDER = {
  location: "Kannauj, UP",
  temperature: 28,
  unit: "°C",
  condition: "Clear skies",
  sunrise: "5:42 AM",
  sunset: "6:58 PM",
  humidity: "48%",
  /** Future: OpenWeather / AccuWeather */
  apiReady: true,
} as const;

export function filterAttractions(
  list: Attraction[],
  category: AttractionCategory
): Attraction[] {
  if (category === "All") return list;
  return list.filter((a) => a.category === category);
}
