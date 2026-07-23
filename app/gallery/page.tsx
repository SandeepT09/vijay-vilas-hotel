import type { Metadata } from "next";
import { Gallery } from "@/components/home/gallery/Gallery";

export const metadata: Metadata = {
  title: "Gallery",
  description:
    "Explore photographs of rooms, dining, banquets and celebrations at Vijay Vilas Luxury Hotel.",
};

export default function GalleryPage() {
  return <Gallery />;
}
