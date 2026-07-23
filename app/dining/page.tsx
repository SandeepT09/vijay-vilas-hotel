import type { Metadata } from "next";
import { Dining } from "@/components/home/dining/Dining";

export const metadata: Metadata = {
  title: "Dining",
  description:
    "Fine dining and culinary experiences at Vijay Vilas Luxury Hotel restaurant in Kannauj.",
};

export default function DiningPage() {
  return <Dining />;
}
