import type { Metadata } from "next";
import { Amenities } from "@/components/home/amenities/Amenities";

export const metadata: Metadata = {
  title: "Amenities",
  description:
    "Premium amenities and guest comforts at Vijay Vilas Luxury Hotel, Kannauj.",
};

export default function AmenitiesPage() {
  return <Amenities />;
}
