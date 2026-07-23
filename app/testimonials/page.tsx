import type { Metadata } from "next";
import { Testimonials } from "@/components/home/testimonials/Testimonials";

export const metadata: Metadata = {
  title: "Guest Stories",
  description:
    "Read guest reviews and stories from stays at Vijay Vilas Luxury Hotel in Kannauj.",
};

export default function TestimonialsPage() {
  return <Testimonials />;
}
