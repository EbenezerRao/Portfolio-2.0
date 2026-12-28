import { Container } from "@/components/layout/container";
import { ArcadeBanner } from "@/features/home/arcade-banner";
import { CapabilitiesSection } from "@/features/home/capabilities-section";
import { ContactSection } from "@/features/home/contact-section";
import { EngineeringLabSection } from "@/features/home/engineering-lab-section";
import { ExperienceSection } from "@/features/home/experience-section";
import { HeroSection } from "@/features/home/hero-section";
import { WorkSection } from "@/features/home/work-section";
import { WritingSection } from "@/features/writing/writing-section";

export default function Home() {
  return (
    <Container as="main" className="pb-12">
      <HeroSection />
      <WorkSection />
      <WritingSection />
      <ArcadeBanner />
      <CapabilitiesSection />
      <EngineeringLabSection />
      <ExperienceSection />
      <ContactSection />
    </Container>
  );
}
