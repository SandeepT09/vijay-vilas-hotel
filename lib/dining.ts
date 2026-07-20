/**
 * Signature Dining experience data.
 * Add / remove items here — UI updates automatically.
 */

export type DiningIconId =
  | "sunrise"
  | "sun"
  | "moon"
  | "lock"
  | "family"
  | "party"
  | "briefcase"
  | "leaf"
  | "chef"
  | "utensils"
  | "sparkles"
  | "bell"
  | "menu"
  | "users";

export type DiningExperience = {
  id: number;
  title: string;
  description: string;
  timing: string;
  icon: DiningIconId;
  image: string;
  imageAlt: string;
};

export type SignatureDish = {
  id: string;
  cuisine: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
};

export type DiningGalleryItem = {
  id: string;
  image: string;
  title: string;
  description: string;
};

export type DiningFeature = {
  id: string;
  title: string;
  description: string;
  icon: DiningIconId;
};

export const DINING_HERO = {
  image: "/images/dining/hero.png",
  imageAlt: "Fine dining ambience at Vijay Vilas Luxury Hotel",
  overlayLabel: "Kannauj · Culinary",
  headline: "A Culinary Experience Worth Remembering",
  subheading:
    "Every meal at Vijay Vilas is thoughtfully prepared with fresh ingredients, elegant presentation and genuine hospitality. Whether it's breakfast, lunch, dinner or a celebration, every dining experience is crafted to create lasting memories.",
} as const;

export const DINING_STORY = {
  eyebrow: "Our Restaurant",
  lines: [
    "Great conversations begin around a beautifully prepared meal.",
    "At Vijay Vilas, our restaurant is designed to bring together authentic flavours, warm hospitality and refined ambience, creating moments that guests remember long after their journey ends.",
  ],
} as const;

export const DINING_CHEF_QUOTE =
  "Great food is remembered not only by its taste, but by the warmth with which it is served.";

/** Dining experiences — extend freely */
export const diningExperiences: DiningExperience[] = [
  {
    id: 1,
    title: "Breakfast",
    description:
      "A gracious morning table of fresh juices, warm breads and thoughtfully prepared classics to begin the day.",
    timing: "7:00 AM – 10:30 AM",
    icon: "sunrise",
    image: "/images/dining/breakfast.png",
    imageAlt: "Breakfast service at Vijay Vilas",
  },
  {
    id: 2,
    title: "Lunch",
    description:
      "Midday dining with balanced flavours—ideal for leisurely guests, family gatherings and business conversations.",
    timing: "12:30 PM – 3:30 PM",
    icon: "sun",
    image: "/images/dining/lunch.png",
    imageAlt: "Lunch dining ambience",
  },
  {
    id: 3,
    title: "Dinner",
    description:
      "An evening of refined plates, soft lighting and unhurried hospitality—crafted for memorable nights.",
    timing: "7:00 PM – 11:00 PM",
    icon: "moon",
    image: "/images/dining/dinner.png",
    imageAlt: "Dinner service in elegant restaurant setting",
  },
  {
    id: 4,
    title: "Private Dining",
    description:
      "Intimate spaces for reserved occasions—quiet elegance, personalised service and curated menus.",
    timing: "By reservation",
    icon: "lock",
    image: "/images/dining/private.png",
    imageAlt: "Private dining room atmosphere",
  },
  {
    id: 5,
    title: "Family Dining",
    description:
      "Welcoming tables where generations gather—generous portions, familiar flavours and warm attention.",
    timing: "All day",
    icon: "family",
    image: "/images/dining/family.png",
    imageAlt: "Family-friendly dining at the hotel",
  },
  {
    id: 6,
    title: "Celebration Dining",
    description:
      "Birthdays, anniversaries and milestones elevated with presentation, ambience and gracious hosting.",
    timing: "By reservation",
    icon: "party",
    image: "/images/dining/celebration.png",
    imageAlt: "Celebration dining setup",
  },
  {
    id: 7,
    title: "Corporate Lunch",
    description:
      "Polished midday hosting for colleagues and clients—efficient service with a luxury hotel composure.",
    timing: "By reservation",
    icon: "briefcase",
    image: "/images/dining/corporate.png",
    imageAlt: "Corporate lunch hospitality",
  },
  {
    id: 8,
    title: "Outdoor Catering",
    description:
      "Premium catering support for outdoor gatherings—placeholder experience awaiting seasonal expansion.",
    timing: "On request",
    icon: "leaf",
    image: "/images/dining/outdoor.png",
    imageAlt: "Outdoor catering placeholder ambience",
  },
];

/** Cuisine showcase — no prices */
export const signatureDishes: SignatureDish[] = [
  {
    id: "north",
    cuisine: "North Indian",
    title: "Royal North Indian Thali",
    description:
      "A composed journey of aromatic gravies, tandoor specialties and seasonal accompaniments.",
    image: "/images/dining/dinner.png",
    imageAlt: "North Indian cuisine presentation placeholder",
  },
  {
    id: "south",
    cuisine: "South Indian",
    title: "Coastal South Indian Classics",
    description:
      "Soft dosas, fragrant rice and coconut-forward flavours prepared with quiet authenticity.",
    image: "/images/dining/breakfast.png",
    imageAlt: "South Indian cuisine presentation placeholder",
  },
  {
    id: "chinese",
    cuisine: "Chinese",
    title: "Pan-Asian Favourites",
    description:
      "Wok-fired dishes and comforting broths with balanced spice and elegant plating.",
    image: "/images/dining/lunch.png",
    imageAlt: "Chinese cuisine presentation placeholder",
  },
  {
    id: "continental",
    cuisine: "Continental",
    title: "Continental Selections",
    description:
      "Refined Western plates composed for leisurely lunches and candlelit evenings.",
    image: "/images/dining/private.png",
    imageAlt: "Continental cuisine presentation placeholder",
  },
  {
    id: "desserts",
    cuisine: "Desserts",
    title: "Sweet Conclusions",
    description:
      "Delicate desserts to close the meal—light, celebratory and beautifully finished.",
    image: "/images/dining/celebration.png",
    imageAlt: "Dessert presentation placeholder",
  },
  {
    id: "beverages",
    cuisine: "Beverages",
    title: "Signature Sips",
    description:
      "Fresh juices, classic mocktails and warm infusions paired to every course.",
    image: "/images/dining/restaurant.png",
    imageAlt: "Beverage service placeholder",
  },
];

/** Horizontal gallery — add freely; layout adapts */
export const diningGallery: DiningGalleryItem[] = [
  {
    id: "g1",
    image: "/images/dining/gallery-1.png",
    title: "Arrival",
    description: "Warm welcomes that set the tone for the meal ahead.",
  },
  {
    id: "g2",
    image: "/images/dining/gallery-2.png",
    title: "Ambience",
    description: "Spaces composed for conversation and composure.",
  },
  {
    id: "g3",
    image: "/images/dining/gallery-3.png",
    title: "Details",
    description: "Lighting and texture that elevate every plate.",
  },
  {
    id: "g4",
    image: "/images/dining/gallery-4.png",
    title: "Comfort",
    description: "Seating designed for lingering without hurry.",
  },
  {
    id: "g5",
    image: "/images/dining/gallery-5.png",
    title: "Service",
    description: "Hospitality that anticipates before it is asked.",
  },
  {
    id: "g6",
    image: "/images/dining/gallery-6.png",
    title: "Evenings",
    description: "Dinner hours wrapped in soft gold and quiet grace.",
  },
  {
    id: "g7",
    image: "/images/dining/hero.png",
    title: "The Table",
    description: "Where flavours meet and memories begin.",
  },
  {
    id: "g8",
    image: "/images/dining/family.png",
    title: "Together",
    description: "Family tables filled with warmth and generosity.",
  },
];

export const diningFeatures: DiningFeature[] = [
  {
    id: "fresh",
    title: "Fresh Ingredients",
    description: "Seasonal produce and careful sourcing in every preparation.",
    icon: "leaf",
  },
  {
    id: "chefs",
    title: "Expert Chefs",
    description: "Culinary craftsmanship with an eye for elegance and balance.",
    icon: "chef",
  },
  {
    id: "family",
    title: "Family Friendly",
    description: "Welcoming spaces where children and elders dine with ease.",
    icon: "family",
  },
  {
    id: "seating",
    title: "Elegant Seating",
    description: "Refined layouts for intimacy, celebration and quiet meals.",
    icon: "utensils",
  },
  {
    id: "celebration",
    title: "Celebration Dining",
    description: "Milestones hosted with presentation and personal care.",
    icon: "party",
  },
  {
    id: "private",
    title: "Private Gatherings",
    description: "Reserved corners for confidential or intimate occasions.",
    icon: "lock",
  },
  {
    id: "room-service",
    title: "Room Service",
    description: "In-room dining delivered with the same gracious standard.",
    icon: "bell",
  },
  {
    id: "menu",
    title: "Customized Menu",
    description: "Menus adapted for preferences, diets and special requests.",
    icon: "menu",
  },
];

export const DINING_CTA = {
  headline: "Reserve Your Dining Experience",
  body: "Whether you are a hotel guest or joining us from Kannauj, reserve a table and let us host an evening worth remembering.",
  buttonLabel: "Book a Table",
} as const;
