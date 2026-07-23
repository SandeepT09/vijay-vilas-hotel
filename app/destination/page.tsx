import type { Metadata } from "next";
import { Destination } from "@/components/home/destination/Destination";

export const metadata: Metadata = {
  title: "Discover Kannauj",
  description:
    "Explore Kannauj—the perfume capital—and nearby experiences from Vijay Vilas Luxury Hotel.",
};

export default function DestinationPage() {
  return <Destination />;
}
