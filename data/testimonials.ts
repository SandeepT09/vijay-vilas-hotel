/**
 * Guest Stories & Trust — testimonial and social-proof data.
 * Add reviews here — UI updates automatically.
 * Structured for future Google Reviews API mapping.
 */

export type StayType =
  | "All"
  | "Family"
  | "Business"
  | "Wedding"
  | "Couples"
  | "Solo"
  | "Events";

export type Testimonial = {
  id: number;
  name: string;
  city: string;
  rating: number;
  stayType: Exclude<StayType, "All">;
  review: string;
  avatar: string;
  date: string;
  featured: boolean;
};

export type TrustMetric = {
  id: string;
  label: string;
  value: number;
  suffix: string;
};

export type LoveReason = {
  id: string;
  title: string;
  description: string;
  icon: "hospitality" | "rooms" | "food" | "location" | "banquet" | "staff" | "value" | "peace";
};

export type AwardItem = {
  id: string;
  title: string;
  subtitle: string;
};

export type SocialProofItem = {
  id: string;
  label: string;
};

/** Google review summary — swap values when API is connected */
export const GOOGLE_REVIEW_SUMMARY = {
  rating: 4.8,
  maxRating: 5,
  label: "Based on Google Reviews",
  verifiedLabel: "Verified Guests",
  reviewCount: 128,
  reviewCountLabel: "Guest Reviews",
  /** Future: populate from Google Places / Reviews API */
  apiReady: true,
  source: "google" as const,
} as const;

export const TESTIMONIALS_COPY = {
  eyebrow: "Guest Stories",
  headline: "Loved by Every Guest",
  subheading:
    "Every visit leaves behind a story of comfort, celebration and unforgettable hospitality.",
  intro: [
    "The finest compliment we receive is when our guests return with family and friends.",
    "Every smile, every celebration and every memorable stay inspires us to deliver hospitality beyond expectations.",
  ],
  ctaHeadline: "Become Our Next Happy Guest",
  ctaBody:
    "Experience comfort, elegance and genuine hospitality at Vijay Vilas Luxury Hotel.",
  ctaButton: "Reserve Your Stay",
  videoTitle: "Hear From Our Guests",
  videoSubtitle:
    "Video stories coming soon—reserve a stay and create your own chapter.",
} as const;

export const REVIEW_FILTERS: StayType[] = [
  "All",
  "Family",
  "Business",
  "Wedding",
  "Couples",
  "Solo",
  "Events",
];

export const testimonials: Testimonial[] = [
  {
    id: 1,
    name: "Ananya Sharma",
    city: "Lucknow",
    rating: 5,
    stayType: "Family",
    review:
      "From the warm welcome to the thoughtful details in our room, Vijay Vilas made our family trip feel effortless. The children were comfortable, the food was wonderful, and we already plan to return.",
    avatar: "/images/testimonials/avatar-1.png",
    date: "March 2026",
    featured: true,
  },
  {
    id: 2,
    name: "Rohit Mehta",
    city: "Kanpur",
    rating: 5,
    stayType: "Business",
    review:
      "Quiet rooms, reliable service and a professional atmosphere—exactly what I needed between meetings. The team anticipated every small request with genuine care.",
    avatar: "/images/testimonials/avatar-2.png",
    date: "February 2026",
    featured: false,
  },
  {
    id: 3,
    name: "Priya & Kabir",
    city: "Delhi",
    rating: 5,
    stayType: "Wedding",
    review:
      "Our reception felt regal yet personal. The banquet team orchestrated every moment with grace—guests still talk about the warmth of the evening.",
    avatar: "/images/testimonials/avatar-3.png",
    date: "January 2026",
    featured: true,
  },
  {
    id: 4,
    name: "Sana Iqbal",
    city: "Agra",
    rating: 5,
    stayType: "Couples",
    review:
      "An anniversary escape done right. Soft lighting, attentive dining and a peaceful night’s rest—luxury without pretension.",
    avatar: "/images/testimonials/avatar-4.png",
    date: "December 2025",
    featured: false,
  },
  {
    id: 5,
    name: "Vikram Singh",
    city: "Varanasi",
    rating: 5,
    stayType: "Solo",
    review:
      "Travelling alone, I felt looked after from check-in to checkout. Spotless rooms, kind staff and excellent food made Kannauj feel welcoming.",
    avatar: "/images/testimonials/avatar-5.png",
    date: "November 2025",
    featured: false,
  },
  {
    id: 6,
    name: "Neha Kapoor",
    city: "Noida",
    rating: 5,
    stayType: "Events",
    review:
      "We hosted a corporate evening that impressed every client. Seamless coordination, beautiful spaces and hospitality that elevated the whole gathering.",
    avatar: "/images/testimonials/avatar-6.png",
    date: "October 2025",
    featured: false,
  },
  {
    id: 7,
    name: "Aarav Patel",
    city: "Ahmedabad",
    rating: 5,
    stayType: "Family",
    review:
      "Spacious rooms and generous dining made our multi-generational trip easy. The staff remembered our preferences—true hospitality.",
    avatar: "/images/testimonials/avatar-2.png",
    date: "September 2025",
    featured: false,
  },
  {
    id: 8,
    name: "Meera Joshi",
    city: "Jaipur",
    rating: 5,
    stayType: "Couples",
    review:
      "Elegant interiors and unhurried service. We lingered over dinner and felt completely at ease throughout our stay.",
    avatar: "/images/testimonials/avatar-1.png",
    date: "August 2025",
    featured: false,
  },
];

export const trustMetrics: TrustMetric[] = [
  { id: "guests", label: "Happy Guests", value: 12000, suffix: "+" },
  { id: "rooms", label: "Luxury Rooms", value: 48, suffix: "+" },
  { id: "events", label: "Events Hosted", value: 850, suffix: "+" },
  { id: "satisfaction", label: "Guest Satisfaction", value: 98, suffix: "%" },
  { id: "years", label: "Years of Hospitality", value: 12, suffix: "+" },
];

export const whyGuestsLoveUs: LoveReason[] = [
  {
    id: "hospitality",
    title: "Exceptional Hospitality",
    description: "Warm, anticipatory service that makes every guest feel known.",
    icon: "hospitality",
  },
  {
    id: "rooms",
    title: "Spotless Rooms",
    description: "Impeccable standards—fresh, calm and thoughtfully prepared.",
    icon: "rooms",
  },
  {
    id: "food",
    title: "Delicious Food",
    description: "Fresh flavours and elegant presentation at every meal.",
    icon: "food",
  },
  {
    id: "location",
    title: "Perfect Location",
    description: "A convenient Kannauj address with a sense of arrival.",
    icon: "location",
  },
  {
    id: "banquet",
    title: "Beautiful Banquet",
    description: "Celebration spaces designed for unforgettable occasions.",
    icon: "banquet",
  },
  {
    id: "staff",
    title: "Professional Staff",
    description: "Trained hosts who balance polish with genuine kindness.",
    icon: "staff",
  },
  {
    id: "value",
    title: "Value for Money",
    description: "Premium comfort that feels considered, never excessive.",
    icon: "value",
  },
  {
    id: "peace",
    title: "Peaceful Atmosphere",
    description: "Quiet composure throughout the property—rest, restored.",
    icon: "peace",
  },
];

export const awards: AwardItem[] = [
  {
    id: "hospitality",
    title: "Best Hospitality",
    subtitle: "Recognition placeholder",
  },
  {
    id: "choice",
    title: "Guest Choice",
    subtitle: "Recognition placeholder",
  },
  {
    id: "premium",
    title: "Premium Stay",
    subtitle: "Recognition placeholder",
  },
  {
    id: "excellence",
    title: "Excellence in Service",
    subtitle: "Recognition placeholder",
  },
];

export const socialProofStrip: SocialProofItem[] = [
  { id: "families", label: "Trusted by Families" },
  { id: "business", label: "Business Travellers" },
  { id: "wedding", label: "Wedding Guests" },
  { id: "corporate", label: "Corporate Clients" },
];

export const VIDEO_TESTIMONIAL = {
  poster: "/images/testimonials/video-poster.png",
  title: "Guest Reflections",
  /** Future: replace with streaming URL */
  src: null as string | null,
  durationLabel: "Coming Soon",
} as const;

export function filterTestimonials(
  list: Testimonial[],
  stayType: StayType
): Testimonial[] {
  if (stayType === "All") return list;
  return list.filter((t) => t.stayType === stayType);
}

export function getFeaturedTestimonial(
  list: Testimonial[]
): Testimonial | undefined {
  return list.find((t) => t.featured) ?? list[0];
}
