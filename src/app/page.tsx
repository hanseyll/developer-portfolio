import { Hero } from "@/components/hero";
import { AboutSection, ContactSection, ProjectsSection, SkillsSection } from "@/components/sections";

export default function Home() {
  return (
    <>
      <Hero />
      <ProjectsSection />
      <AboutSection />
      <SkillsSection />
      <ContactSection />
    </>
  );
}
