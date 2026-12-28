import { Section } from "@/components/layout/section";
import { Reveal } from "@/components/ui/reveal";
import { experience } from "@/content/portfolio";
import { ExperienceTimeline } from "@/features/home/experience-timeline";

export function ExperienceSection() {
  return (
    <Section
      id="experience"
      index="05"
      label="My Journey"
      title="Community, open source & milestones"
      description="Filter by focus area and select any milestone to explore leadership roles, workshops, and engineering growth."
    >
      <Reveal>
        <ExperienceTimeline items={experience} />
      </Reveal>
    </Section>
  );
}
