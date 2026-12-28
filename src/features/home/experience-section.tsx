import { Section } from "@/components/layout/section";
import { Reveal } from "@/components/ui/reveal";
import { experience } from "@/content/portfolio";
import { ExperienceTimeline } from "@/features/home/experience-timeline";

export function ExperienceSection() {
  return (
    <Section
      id="experience"
      index="03"
      label="Leadership & Community"
      title="Track record"
      description="Select a role to inspect community initiatives, engineering workshops, and open-source leadership."
    >
      <Reveal>
        <ExperienceTimeline items={experience} />
      </Reveal>
    </Section>
  );
}
