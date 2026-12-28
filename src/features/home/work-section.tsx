import { Section } from "@/components/layout/section";
import { Reveal } from "@/components/ui/reveal";
import { profile, projects } from "@/content/portfolio";
import { ProjectExplorer } from "@/features/home/project-explorer";

export function WorkSection() {
  const featured = projects.filter((p) => p.featured);
  const github = profile.socials.find((s) => s.label === "GitHub");

  return (
    <Section
      id="work"
      index="01"
      label="Selected work"
      title="Systems & products"
      description="Filter by stack or open any project to inspect its architecture, highlights, and database schema."
    >
      <Reveal>
        <ProjectExplorer
          projects={featured}
          githubHref={github?.href}
          githubHandle={github?.handle}
        />
      </Reveal>
    </Section>
  );
}
