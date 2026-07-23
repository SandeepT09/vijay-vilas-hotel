import type { Metadata } from "next";
import { About } from "@/components/home/about/About";

export const metadata: Metadata = {
  title: "About",
  description:
    "Discover the story, philosophy and hospitality of Vijay Vilas Luxury Hotel in Kannauj.",
};

export default function AboutPage() {
  return <About />;
}
