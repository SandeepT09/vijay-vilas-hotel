import { Hero } from "@/components/home/Hero";
import { HomeAboutPreview } from "@/components/home/HomeAboutPreview";
import { HomeRoomsPreview } from "@/components/home/HomeRoomsPreview";
import { HomeAmenitiesPreview } from "@/components/home/HomeAmenitiesPreview";
import { HomeWeddingDining } from "@/components/home/HomeWeddingDining";
import { HomeGalleryPreview } from "@/components/home/HomeGalleryPreview";
import { HomeReviewsPreview } from "@/components/home/HomeReviewsPreview";
import { HomeContactPreview } from "@/components/home/HomeContactPreview";

/**
 * Homepage — conversion-focused luxury preview.
 * Full section experiences live on dedicated routes.
 */
export default function HomePage() {
  return (
    <>
      <Hero />
      <HomeAboutPreview />
      <HomeRoomsPreview />
      <HomeAmenitiesPreview />
      <HomeWeddingDining />
      <HomeGalleryPreview />
      <HomeReviewsPreview />
      <HomeContactPreview />
    </>
  );
}
