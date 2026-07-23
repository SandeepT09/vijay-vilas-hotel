import type { Metadata } from "next";
import { Banquet } from "@/components/home/banquet/Banquet";

export const metadata: Metadata = {
  title: "Weddings & Events",
  description:
    "Host weddings, receptions and celebrations at Vijay Vilas Luxury Hotel banquet spaces in Kannauj.",
};

export default function BanquetPage() {
  return <Banquet />;
}
