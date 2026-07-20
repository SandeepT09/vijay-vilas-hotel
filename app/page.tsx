import { Hero } from "@/components/home/Hero";
import { About } from "@/components/home/about/About";
import { Rooms } from "@/components/home/rooms/Rooms";
import { Amenities } from "@/components/home/amenities/Amenities";
import { Banquet } from "@/components/home/banquet/Banquet";
import { Dining } from "@/components/home/dining/Dining";
import { Gallery } from "@/components/home/gallery/Gallery";
import { Testimonials } from "@/components/home/testimonials/Testimonials";
import { Destination } from "@/components/home/destination/Destination";
import { Contact } from "@/components/home/contact/Contact";

/**
 * Homepage — Hero through Concierge Contact.
 */
export default function HomePage() {
  return (
    <>
      <Hero />
      <About />
      <Rooms />
      <Amenities />
      <Banquet />
      <Dining />
      <Gallery />
      <Testimonials />
      <Destination />
      <Contact />
    </>
  );
}
