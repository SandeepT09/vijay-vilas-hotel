import type { Metadata } from "next";
import { Rooms } from "@/components/home/rooms/Rooms";

export const metadata: Metadata = {
  title: "Rooms",
  description:
    "Explore luxury rooms and suites at Vijay Vilas Luxury Hotel—elegant spaces for rest and celebration.",
};

export default function RoomsPage() {
  return <Rooms />;
}
