import { Section } from "@/components/layout/section";
import { Reveal } from "@/components/ui/reveal";
import { capabilities, projects } from "@/content/portfolio";
import { SkillsShowcase } from "@/features/home/skills-showcase";

export function CapabilitiesSection() {
  return (
    <Section
      id="capabilities"
      index="02"
      label="Capabilities"
      title="How I build"
      description="Explore each engineering layer or click any skill to see where it is applied."
    >
      <Reveal>
        <SkillsShowcase groups={capabilities} projects={projects} />
      </Reveal>
    </Section>
  );
}
