import { AboutStory } from "@/components/home/about/AboutStory";
import { AboutPhilosophy } from "@/components/home/about/AboutPhilosophy";
import { ExperienceCards } from "@/components/home/about/ExperienceCards";
import { AboutGallery } from "@/components/home/about/AboutGallery";
import { AboutStats } from "@/components/home/about/AboutStats";

/**
 * About Vijay Vilas — emotional luxury storytelling section.
 * Composes story, philosophy, experiences, cinematic gallery, and stats.
 */
export function About() {
  return (
    <section
      id="about"
      aria-label="About Vijay Vilas Luxury Hotel"
      className="relative scroll-mt-24"
    >
      <AboutStory />
      <AboutPhilosophy />
      <ExperienceCards />
      <AboutGallery />
      <AboutStats />
    </section>
  );
}
