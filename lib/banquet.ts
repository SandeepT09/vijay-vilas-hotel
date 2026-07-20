/**
 * Wedding & Banquet experience data.
 * Add / remove items here — UI updates automatically.
 */

export type EventIconId =
  | "rings"
  | "champagne"
  | "heart"
  | "cake"
  | "calendar"
  | "briefcase"
  | "users"
  | "glass"
  | "home"
  | "sparkles"
  | "utensils"
  | "key";

export type BanquetEvent = {
  id: number;
  title: string;
  description: string;
  capacity: string;
  icon: EventIconId;
  image: string;
  imageAlt: string;
};

export type TimelineStep = {
  id: string;
  title: string;
  description: string;
};

export type BanquetFeature = {
  id: string;
  title: string;
  description: string;
  icon: EventIconId;
};

export type BanquetGalleryImage = {
  id: string;
  src: string;
  alt: string;
  caption?: string;
};

export type EventPackage = {
  id: string;
  name: string;
  tagline: string;
  highlights: string[];
  featured?: boolean;
};

export type BanquetTestimonial = {
  id: string;
  quote: string;
  name: string;
  occasion: string;
  photo: string;
  photoAlt: string;
};

export const BANQUET_STORY = {
  eyebrow: "Weddings & Celebrations",
  headline: "Celebrate Life's Greatest Moments",
  subheading:
    "From intimate celebrations to grand weddings and corporate gatherings, Vijay Vilas transforms every occasion into an unforgettable experience.",
  paragraphs: [
    "Some moments deserve more than just a venue.",
    "They deserve elegance, warmth, impeccable service and memories that last forever.",
    "At Vijay Vilas, every celebration is thoughtfully crafted to become a timeless story.",
  ],
} as const;

export const BANQUET_HERO = {
  image: "/images/banquet/hero.png",
  imageAlt: "Elegant celebration ambience at Vijay Vilas Luxury Hotel",
  overlayLabel: "Kannauj · Celebrations",
} as const;

/** Event types — extend this array; cards update automatically */
export const events: BanquetEvent[] = [
  {
    id: 1,
    title: "Wedding Ceremony",
    description:
      "Sacred vows in a refined setting—where tradition meets contemporary elegance for your most meaningful day.",
    capacity: "Up to 250 guests",
    icon: "rings",
    image: "/images/banquet/hall.png",
    imageAlt: "Grand hall prepared for a wedding ceremony",
  },
  {
    id: 2,
    title: "Wedding Reception",
    description:
      "A luminous evening of celebration—curated lighting, gracious hospitality and space for every cherished guest.",
    capacity: "Up to 300 guests",
    icon: "champagne",
    image: "/images/banquet/ceiling.png",
    imageAlt: "Opulent banquet interiors for a wedding reception",
  },
  {
    id: 3,
    title: "Engagement",
    description:
      "Intimate beginnings marked with warmth—an elegant canvas for rings, blessings and first celebrations.",
    capacity: "Up to 120 guests",
    icon: "heart",
    image: "/images/banquet/intimate.png",
    imageAlt: "Intimate engagement celebration setting",
  },
  {
    id: 4,
    title: "Birthday Celebration",
    description:
      "Milestone birthdays elevated with refined décor, personalised hospitality and joyful atmosphere.",
    capacity: "Up to 150 guests",
    icon: "cake",
    image: "/images/banquet/dining.png",
    imageAlt: "Celebratory dining space for birthdays",
  },
  {
    id: 5,
    title: "Anniversary",
    description:
      "Honour years of togetherness in a romantic, carefully composed setting designed for quiet grandeur.",
    capacity: "Up to 100 guests",
    icon: "calendar",
    image: "/images/banquet/reception.png",
    imageAlt: "Romantic anniversary celebration ambience",
  },
  {
    id: 6,
    title: "Corporate Meeting",
    description:
      "Polished spaces for focused dialogue—professional support with the composure of a luxury hotel.",
    capacity: "Up to 80 guests",
    icon: "briefcase",
    image: "/images/banquet/business.png",
    imageAlt: "Corporate meeting venue at the hotel",
  },
  {
    id: 7,
    title: "Conference",
    description:
      "Seamless conferences with AV readiness, attentive service and venues that command quiet respect.",
    capacity: "Up to 200 guests",
    icon: "users",
    image: "/images/banquet/business.png",
    imageAlt: "Conference hall ready for gatherings",
  },
  {
    id: 8,
    title: "Cocktail Night",
    description:
      "An evening of refined social energy—ambient lighting, elegant pours and effortless conversation.",
    capacity: "Up to 180 guests",
    icon: "glass",
    image: "/images/banquet/dining.png",
    imageAlt: "Cocktail reception atmosphere",
  },
  {
    id: 9,
    title: "Family Gathering",
    description:
      "Reunions that feel like home—spacious, welcoming and arranged with thoughtful hospitality.",
    capacity: "Up to 150 guests",
    icon: "home",
    image: "/images/banquet/family.png",
    imageAlt: "Family gathering hospitality space",
  },
  {
    id: 10,
    title: "Festival Celebration",
    description:
      "Festive gatherings infused with culture and warmth—celebrated with grace and attentive detail.",
    capacity: "Up to 220 guests",
    icon: "sparkles",
    image: "/images/banquet/hall.png",
    imageAlt: "Festive celebration venue décor",
  },
  {
    id: 11,
    title: "Luxury Dinner",
    description:
      "Private dining experiences where cuisine, setting and service compose an evening to remember.",
    capacity: "Up to 60 guests",
    icon: "utensils",
    image: "/images/banquet/dining.png",
    imageAlt: "Luxury private dinner setting",
  },
  {
    id: 12,
    title: "Private Events",
    description:
      "Bespoke occasions designed entirely around you—flexible spaces, discreet service, lasting impressions.",
    capacity: "Custom capacity",
    icon: "key",
    image: "/images/banquet/exterior.png",
    imageAlt: "Private event venue at Vijay Vilas",
  },
];

export const eventTimeline: TimelineStep[] = [
  {
    id: "inquiry",
    title: "Inquiry",
    description: "Share your vision—we listen with care and clarity.",
  },
  {
    id: "visit",
    title: "Venue Visit",
    description: "Walk the spaces and feel the ambience in person.",
  },
  {
    id: "custom",
    title: "Customization",
    description: "Shape décor, menus and flow around your story.",
  },
  {
    id: "confirm",
    title: "Confirmation",
    description: "Lock the date with confidence and a dedicated plan.",
  },
  {
    id: "celebrate",
    title: "Celebration",
    description: "Arrive as guests—we host every detail for you.",
  },
  {
    id: "memories",
    title: "Memories Forever",
    description: "Leave with moments that linger long after the night.",
  },
];

export const banquetFeatures: BanquetFeature[] = [
  {
    id: "decor",
    title: "Luxury Decorations",
    description: "Thoughtful florals and styling that elevate every frame.",
    icon: "sparkles",
  },
  {
    id: "catering",
    title: "Premium Catering",
    description: "Menus crafted for celebration—refined, generous, memorable.",
    icon: "utensils",
  },
  {
    id: "manager",
    title: "Dedicated Event Manager",
    description: "One trusted guide from first inquiry to final farewell.",
    icon: "key",
  },
  {
    id: "parking",
    title: "Parking",
    description: "Complimentary convenience for guests arriving by car.",
    icon: "home",
  },
  {
    id: "av",
    title: "Audio & Lighting",
    description: "Atmosphere engineered with clarity, warmth and drama.",
    icon: "glass",
  },
  {
    id: "photo",
    title: "Photography Support",
    description: "Spaces and timing arranged for beautiful documentation.",
    icon: "heart",
  },
  {
    id: "seating",
    title: "Elegant Seating",
    description: "Comfortable arrangements composed for flow and intimacy.",
    icon: "users",
  },
  {
    id: "packages",
    title: "Customized Packages",
    description: "Flexible offerings shaped around your occasion and scale.",
    icon: "calendar",
  },
  {
    id: "hospitality",
    title: "Premium Hospitality",
    description: "Service that anticipates needs before they are spoken.",
    icon: "champagne",
  },
];

/** Horizontal gallery — add images freely; layout adapts */
export const banquetGallery: BanquetGalleryImage[] = [
  {
    id: "g1",
    src: "/images/banquet/hero.png",
    alt: "Celebration ambience at Vijay Vilas",
    caption: "Atmosphere",
  },
  {
    id: "g2",
    src: "/images/banquet/hall.png",
    alt: "Grand banquet hall interiors",
    caption: "Grand Hall",
  },
  {
    id: "g3",
    src: "/images/banquet/ceiling.png",
    alt: "Ornate ceiling and event lighting",
    caption: "Details",
  },
  {
    id: "g4",
    src: "/images/banquet/dining.png",
    alt: "Elegant dining for celebrations",
    caption: "Dining",
  },
  {
    id: "g5",
    src: "/images/banquet/reception.png",
    alt: "Warm reception hospitality",
    caption: "Welcome",
  },
  {
    id: "g6",
    src: "/images/banquet/family.png",
    alt: "Gathering spaces for families",
    caption: "Together",
  },
  {
    id: "g7",
    src: "/images/banquet/entrance.png",
    alt: "Hotel entrance for arriving guests",
    caption: "Arrival",
  },
  {
    id: "g8",
    src: "/images/banquet/exterior.png",
    alt: "Vijay Vilas exterior presence",
    caption: "Setting",
  },
];

export const eventPackages: EventPackage[] = [
  {
    id: "silver",
    name: "Silver Celebration",
    tagline: "Refined essentials for intimate gatherings.",
    highlights: [
      "Venue styling essentials",
      "Dedicated coordination",
      "Premium catering options",
      "Guest parking",
    ],
  },
  {
    id: "gold",
    name: "Gold Celebration",
    tagline: "Elevated hosting for milestone occasions.",
    highlights: [
      "Enhanced décor & lighting",
      "Event manager throughout",
      "Curated menu experience",
      "Audio support",
    ],
    featured: true,
  },
  {
    id: "royal",
    name: "Royal Celebration",
    tagline: "Grand-scale luxury for unforgettable nights.",
    highlights: [
      "Full venue transformation",
      "Priority planning support",
      "Signature hospitality touches",
      "Photography-friendly flow",
    ],
  },
  {
    id: "custom",
    name: "Custom Celebration",
    tagline: "Designed entirely around your vision.",
    highlights: [
      "Bespoke planning",
      "Flexible capacity",
      "Personalised décor narrative",
      "Tailored service rhythm",
    ],
  },
];

export const banquetTestimonials: BanquetTestimonial[] = [
  {
    id: "t1",
    quote:
      "Every detail felt intentional. From the first walkthrough to the final farewell, Vijay Vilas held our wedding with grace we will never forget.",
    name: "Aarav & Meera",
    occasion: "Wedding Reception · Kannauj",
    photo: "/images/banquet/intimate.png",
    photoAlt: "Portrait placeholder for celebrating couple",
  },
];

export const BANQUET_CTA = {
  headline: "Let's Create Your Perfect Celebration",
  body: "Share your date, vision and guest count—our events team will craft a celebration worthy of the moment.",
  buttonLabel: "Plan Your Event",
} as const;
