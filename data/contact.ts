/**
 * Luxury Concierge & Contact — single source of truth.
 * Update this file only when contact details change.
 */

export const CONTACT_COPY = {
  eyebrow: "Concierge",
  headline: "Your Journey Begins Here",
  subheading:
    "Whether you're planning a luxurious stay, a memorable celebration or a business visit, our hospitality team is ready to assist you every step of the way.",
  ctaHeadline: "We Look Forward to Welcoming You",
  ctaBody:
    "Luxury is more than beautiful spaces—it is the warmth of every interaction. Let us help you create an unforgettable stay.",
  primaryCta: "Reserve Your Stay",
  secondaryCta: "Call Concierge",
  formTitle: "Send an Inquiry",
  formSubtitle:
    "Share a few details—our team will respond with care and clarity.",
  successTitle: "Inquiry Received",
  successBody:
    "Thank you. Our concierge team will assist you shortly—or continue via WhatsApp if prompted.",
} as const;

export const HOTEL_CONTACT = {
  name: "Vijay Vilas Luxury Hotel",
  addressLines: [
    "Vijay Nagar",
    "GT Road, Patel Nagar",
    "Saraimeera, Kannauj",
    "Uttar Pradesh 209727",
  ],
  addressFull:
    "Vijay Nagar, GT Road, Patel Nagar, Saraimeera, Kannauj, Uttar Pradesh 209727",
  phoneDisplay: "+91 88585 02418",
  phoneHref: "tel:+918858502418",
  /** Digits only with country code — WhatsApp / wa.me */
  phoneDigits: "918858502418",
  email: "reservations@vijayvilas.com",
  emailHref: "mailto:reservations@vijayvilas.com",
  businessHours: "Reception open 24×7",
  hoursDetail: "Concierge assistance around the clock",
  mapsQuery:
    "Vijay Vilas Luxury Hotel, Vijay Nagar, GT Road, Saraimeera, Kannauj, Uttar Pradesh 209727",
  mapsEmbedUrl: null as string | null,
  mapsDirectionsUrl:
    "https://www.google.com/maps/dir/?api=1&destination=Vijay+Nagar+GT+Road+Patel+Nagar+Saraimeera+Kannauj+Uttar+Pradesh+209727",
  mapsPlaceholderUrl:
    "https://www.google.com/maps?q=Kannauj,+Uttar+Pradesh+209727&output=embed",
  emergencyPhoneDisplay: "+91 88585 02418",
  emergencyPhoneHref: "tel:+918858502418",
  emergencyNote: "For urgent assistance, call our 24×7 front desk.",
} as const;

export type ContactActionId =
  | "call"
  | "email"
  | "whatsapp"
  | "directions";

export type ContactAction = {
  id: ContactActionId;
  title: string;
  description: string;
  href: string;
  external?: boolean;
};

export const contactActions: ContactAction[] = [
  {
    id: "call",
    title: "Call Us",
    description: "Speak directly with our hospitality desk.",
    href: HOTEL_CONTACT.phoneHref,
  },
  {
    id: "email",
    title: "Email Us",
    description: "Send a detailed request at your convenience.",
    href: HOTEL_CONTACT.emailHref,
  },
  {
    id: "whatsapp",
    title: "WhatsApp Reservation",
    description: "Start a reservation chat with our team.",
    href: `https://wa.me/${HOTEL_CONTACT.phoneDigits}?text=${encodeURIComponent(
      `Hello ${HOTEL_CONTACT.name},\n\nI would like to inquire about a reservation.\n\nThank you.`
    )}`,
    external: true,
  },
  {
    id: "directions",
    title: "Get Directions",
    description: "Navigate to Vijay Vilas on Google Maps.",
    href: HOTEL_CONTACT.mapsDirectionsUrl,
    external: true,
  },
];

export type InquiryPurpose =
  | "room-reservation"
  | "wedding"
  | "banquet"
  | "corporate-event"
  | "restaurant-reservation"
  | "general-inquiry";

export const INQUIRY_PURPOSES: {
  id: InquiryPurpose;
  label: string;
  channel: "modal" | "whatsapp";
  roomType?:
    | "event-booking"
    | "restaurant-reservation"
    | "";
}[] = [
  {
    id: "room-reservation",
    label: "Room Reservation",
    channel: "modal",
    roomType: "",
  },
  {
    id: "wedding",
    label: "Wedding",
    channel: "modal",
    roomType: "event-booking",
  },
  {
    id: "banquet",
    label: "Banquet",
    channel: "modal",
    roomType: "event-booking",
  },
  {
    id: "corporate-event",
    label: "Corporate Event",
    channel: "modal",
    roomType: "event-booking",
  },
  {
    id: "restaurant-reservation",
    label: "Restaurant Reservation",
    channel: "modal",
    roomType: "restaurant-reservation",
  },
  {
    id: "general-inquiry",
    label: "General Inquiry",
    channel: "whatsapp",
  },
];

export type QuickInfoItem = {
  id: string;
  label: string;
  value: string;
};

export const quickInfo: QuickInfoItem[] = [
  { id: "checkin", label: "Check-in Time", value: "2:00 PM" },
  { id: "checkout", label: "Check-out Time", value: "11:00 AM" },
  { id: "reception", label: "Reception", value: "24×7" },
  { id: "parking", label: "Parking", value: "Available" },
  { id: "wifi", label: "WiFi", value: "Complimentary" },
];

export type FaqItem = {
  id: string;
  question: string;
  answer: string;
};

export const faqPreview: FaqItem[] = [
  {
    id: "checkin",
    question: "What time is check-in?",
    answer:
      "Standard check-in begins at 2:00 PM. Early arrival can often be arranged subject to availability—please contact our concierge in advance.",
  },
  {
    id: "banquet",
    question: "Do you offer banquet facilities?",
    answer:
      "Yes. Our grand banquet spaces host weddings, celebrations and corporate gatherings with dedicated event support.",
  },
  {
    id: "parking",
    question: "Is parking available?",
    answer:
      "Complimentary on-site parking is available for guests. Our team will gladly assist with arrival and valet guidance when needed.",
  },
  {
    id: "reserve",
    question: "How can I reserve a room?",
    answer:
      "Reserve through our online booking experience, WhatsApp, phone, or the inquiry form—our team confirms availability promptly.",
  },
];

export type SocialLink = {
  id: string;
  label: string;
  href: string;
};

export const socialLinks: SocialLink[] = [
  {
    id: "instagram",
    label: "Instagram",
    href: "https://instagram.com/",
  },
  {
    id: "facebook",
    label: "Facebook",
    href: "https://facebook.com/",
  },
  {
    id: "google",
    label: "Google Business",
    href: "https://www.google.com/maps/search/?api=1&query=Vijay+Vilas+Luxury+Hotel+Kannauj",
  },
  {
    id: "youtube",
    label: "YouTube",
    href: "https://youtube.com/",
  },
];

export function buildInquiryWhatsAppMessage(values: {
  fullName: string;
  phone: string;
  email: string;
  purpose: string;
  preferredDate?: string;
  guests?: string;
  message: string;
}): string {
  const lines = [
    `Hello ${HOTEL_CONTACT.name},`,
    ``,
    `I have an inquiry.`,
    ``,
    `Name: ${values.fullName}`,
    `Phone: ${values.phone}`,
  ];
  if (values.email) lines.push(`Email: ${values.email}`);
  lines.push(`Purpose: ${values.purpose}`);
  if (values.preferredDate) lines.push(`Preferred Date: ${values.preferredDate}`);
  if (values.guests) lines.push(`Guests: ${values.guests}`);
  if (values.message) {
    lines.push(``, `Message:`, values.message);
  }
  lines.push(``, `Thank you.`);
  return lines.join("\n");
}

export function openInquiryWhatsApp(message: string): void {
  const url = `https://wa.me/${HOTEL_CONTACT.phoneDigits}?text=${encodeURIComponent(message)}`;
  if (typeof window !== "undefined") {
    window.open(url, "_blank", "noopener,noreferrer");
  }
}
