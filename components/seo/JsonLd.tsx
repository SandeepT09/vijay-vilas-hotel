import { hotelJsonLdString } from "@/lib/schema";

/**
 * Server-rendered Schema.org JSON-LD.
 */
export function JsonLd() {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: hotelJsonLdString() }}
    />
  );
}
