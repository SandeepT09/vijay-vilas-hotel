/**
 * About section content & gallery data.
 * Add gallery items here — layout adapts automatically.
 */

export const ABOUT_EYEBROW = "About Vijay Vilas";
export const ABOUT_POSITIONING = "The finest modern luxury destination in Kannauj.";

export const ABOUT_HEADLINE = "A Destination Crafted for Memorable Moments";

export const ABOUT_STORY = [
  "Nestled along GT Road in Kannauj, Vijay Vilas Luxury Hotel was envisioned as a place where modern architecture meets heartfelt hospitality. Every detail—from the striking glass façade and elegant interiors to the warm service and thoughtfully designed spaces—has been created to make every stay, celebration, and gathering truly memorable.",
  "Whether you're travelling with family, hosting a wedding, attending a business event, or simply seeking a peaceful getaway, Vijay Vilas offers an experience defined by comfort, sophistication, and genuine care.",
  "We don't just welcome guests—we create moments worth remembering.",
] as const;

export const ABOUT_QUOTE = "Every stay tells a story.";

export const ABOUT_LOCATION = {
  lines: [
    "Vijay Nagar, GT Road",
    "Patel Nagar, Saraimeera",
    "Kannauj, Uttar Pradesh",
  ],
} as const;

export const ABOUT_PHILOSOPHY = {
  title: "Our Philosophy",
  paragraphs: [
    "Luxury is not measured by extravagance alone.",
    "It is reflected in every warm welcome, every thoughtfully prepared room, every beautifully served meal, and every unforgettable celebration.",
  ],
  highlight:
    "Deliver genuine hospitality with modern comfort and timeless elegance.",
} as const;

export type AboutGalleryItem = {
  image: string;
  title: string;
  description: string;
  alt: string;
};

/**
 * Cinematic gallery source of truth.
 * Append objects to extend the scroll experience — no layout changes required.
 */
export const aboutGallery: AboutGalleryItem[] = [
  {
    image: "/images/about/exterior.png",
    title: "Hotel Exterior",
    description:
      "A striking glass façade and warm gold accents announce modern luxury along GT Road.",
    alt: "Vijay Vilas Luxury Hotel exterior at dusk with vertical gold lighting",
  },
  {
    image: "/images/about/entrance.png",
    title: "Grand Entrance",
    description:
      "A luminous portico and polished stone welcome guests into an atmosphere of quiet elegance.",
    alt: "Hotel entrance portico with coffered ceiling lights and reflective floors at night",
  },
  {
    image: "/images/about/ceiling.png",
    title: "Designer Ceiling",
    description:
      "Sculptural plasterwork and a cascading gold chandelier define the hotel’s architectural soul.",
    alt: "Looking up at sculptural spiral ceiling with gold chandelier at Vijay Vilas",
  },
  {
    image: "/images/about/room.png",
    title: "Luxury Accommodation",
    description:
      "Thoughtfully designed rooms where burnt-orange accents meet crisp linens and calm light.",
    alt: "Luxury guest room with orange velvet headboard and gold geometric wallpaper",
  },
  {
    image: "/images/about/perfume-tourism.png",
    title: "Kannauj Heritage",
    description:
      "Rooted in the Perfume Capital of India—where fragrance, culture, and hospitality intertwine.",
    alt: "Traditional Kannauj perfume distillery with fresh rose petals",
  },
];

export type ExperienceCardItem = {
  id: string;
  title: string;
  description: string;
  icon: "bed" | "banquet" | "dining" | "heart" | "briefcase" | "family" | "sparkles" | "building";
};

export const ABOUT_EXPERIENCES: ExperienceCardItem[] = [
  {
    id: "accommodation",
    title: "Luxury Accommodation",
    description: "Refined rooms and suites crafted for restful, elegant stays.",
    icon: "bed",
  },
  {
    id: "banquets",
    title: "Elegant Banquets",
    description: "Celebratory spaces designed for weddings and grand occasions.",
    icon: "banquet",
  },
  {
    id: "dining",
    title: "Fine Dining",
    description: "Thoughtfully prepared cuisine served with warm attentiveness.",
    icon: "dining",
  },
  {
    id: "hospitality",
    title: "Personalized Hospitality",
    description: "Genuine care in every welcome, request, and farewell.",
    icon: "heart",
  },
  {
    id: "business",
    title: "Business Events",
    description: "Polished venues for meetings, conferences, and gatherings.",
    icon: "briefcase",
  },
  {
    id: "family",
    title: "Family Celebrations",
    description: "Moments shared with loved ones, elevated with grace.",
    icon: "family",
  },
  {
    id: "comfort",
    title: "Premium Comfort",
    description: "Modern amenities balanced with timeless ease.",
    icon: "sparkles",
  },
  {
    id: "architecture",
    title: "Modern Architecture",
    description: "Glass, light, and form—architecture that inspires presence.",
    icon: "building",
  },
];

export const ABOUT_STATS = [
  { id: "rooms", label: "Luxury Rooms", value: 48, suffix: "+" },
  { id: "guests", label: "Happy Guests", value: 12000, suffix: "+" },
  { id: "events", label: "Events Hosted", value: 850, suffix: "+" },
  { id: "years", label: "Years of Hospitality", value: 8, suffix: "+" },
] as const;
