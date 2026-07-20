import { SITE_NAME, SITE_URL, SITE_LOCATION } from "@/lib/constants";
import { HOTEL_CONTACT } from "@/data/contact";
import { faqPreview } from "@/data/contact";
import { GOOGLE_REVIEW_SUMMARY } from "@/data/testimonials";

/**
 * Schema.org JSON-LD for Vijay Vilas — Hotel + supporting entities.
 * Inject via <script type="application/ld+json"> in layout.
 */
export function buildHotelJsonLd() {
  const hotelId = `${SITE_URL}/#hotel`;

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: SITE_URL,
        name: SITE_NAME,
        description: `${SITE_NAME} — luxury hospitality in ${SITE_LOCATION}.`,
        publisher: { "@id": `${SITE_URL}/#organization` },
        inLanguage: "en-IN",
      },
      {
        "@type": "Organization",
        "@id": `${SITE_URL}/#organization`,
        name: SITE_NAME,
        url: SITE_URL,
        logo: `${SITE_URL}/favicon.svg`,
        contactPoint: {
          "@type": "ContactPoint",
          telephone: HOTEL_CONTACT.phoneDisplay,
          contactType: "reservations",
          areaServed: "IN",
          availableLanguage: ["English", "Hindi"],
        },
        sameAs: [
          "https://instagram.com/",
          "https://facebook.com/",
          "https://youtube.com/",
        ],
      },
      {
        "@type": ["Hotel", "LodgingBusiness", "LocalBusiness"],
        "@id": hotelId,
        name: SITE_NAME,
        description:
          "Luxury hotel in Kannauj offering refined rooms, fine dining, banquet celebrations and genuine hospitality.",
        url: SITE_URL,
        telephone: HOTEL_CONTACT.phoneDisplay,
        email: HOTEL_CONTACT.email,
        image: `${SITE_URL}/images/about/exterior.png`,
        address: {
          "@type": "PostalAddress",
          streetAddress: "Vijay Nagar, GT Road, Patel Nagar, Saraimeera",
          addressLocality: "Kannauj",
          addressRegion: "Uttar Pradesh",
          postalCode: "209727",
          addressCountry: "IN",
        },
        geo: {
          "@type": "GeoCoordinates",
          latitude: 27.0552,
          longitude: 79.918,
        },
        priceRange: "₹₹₹",
        starRating: {
          "@type": "Rating",
          ratingValue: "5",
        },
        aggregateRating: {
          "@type": "AggregateRating",
          ratingValue: String(GOOGLE_REVIEW_SUMMARY.rating),
          reviewCount: String(GOOGLE_REVIEW_SUMMARY.reviewCount),
          bestRating: "5",
        },
        checkinTime: "14:00",
        checkoutTime: "11:00",
        petsAllowed: false,
        amenityFeature: [
          { "@type": "LocationFeatureSpecification", name: "Free WiFi", value: true },
          { "@type": "LocationFeatureSpecification", name: "Free Parking", value: true },
          { "@type": "LocationFeatureSpecification", name: "24h Front Desk", value: true },
          { "@type": "LocationFeatureSpecification", name: "Restaurant", value: true },
          { "@type": "LocationFeatureSpecification", name: "Banquet Hall", value: true },
        ],
        hasMap: HOTEL_CONTACT.mapsDirectionsUrl,
      },
      {
        "@type": "Restaurant",
        "@id": `${SITE_URL}/#restaurant`,
        name: `${SITE_NAME} Restaurant`,
        servesCuisine: ["Indian", "North Indian", "South Indian", "Chinese", "Continental"],
        address: {
          "@type": "PostalAddress",
          streetAddress: "Vijay Nagar, GT Road, Patel Nagar, Saraimeera",
          addressLocality: "Kannauj",
          addressRegion: "Uttar Pradesh",
          postalCode: "209727",
          addressCountry: "IN",
        },
        telephone: HOTEL_CONTACT.phoneDisplay,
        parentOrganization: { "@id": hotelId },
      },
      {
        "@type": "FAQPage",
        "@id": `${SITE_URL}/#faq`,
        mainEntity: faqPreview.map((item) => ({
          "@type": "Question",
          name: item.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: item.answer,
          },
        })),
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${SITE_URL}/#breadcrumb`,
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: SITE_URL,
          },
        ],
      },
    ],
  };
}

export function hotelJsonLdString(): string {
  return JSON.stringify(buildHotelJsonLd());
}
