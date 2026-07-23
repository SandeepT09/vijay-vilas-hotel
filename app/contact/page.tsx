import type { Metadata } from "next";
import { Contact } from "@/components/home/contact/Contact";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact Vijay Vilas Luxury Hotel for reservations, events and dining in Kannauj.",
};

export default function ContactPage() {
  return <Contact />;
}
