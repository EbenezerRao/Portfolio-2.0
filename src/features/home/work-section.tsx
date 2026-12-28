import { ArrowUpRight } from "lucide-react";

import { Section } from "@/components/layout/section";
import { BentoGrid, BentoLinkTile, BentoTile } from "@/components/ui/bento";
import { ButtonLink } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";
import { Heading, Label, Text } from "@/components/ui/typography";
import { profile, projects } from "@/content/portfolio";
import { ProjectDetailsToggle } from "@/features/home/project-details-toggle";
import type { ProjectStatus } from "@/types/portfolio";

const statusLabels: Record<ProjectStatus, string> = {
  shipped: "Shipped",
  "in-progress": "In progress",
  archived: "Archived",
};

export function WorkSection() {
  const featured = projects.filter((p) => p.featured);
  const [flagship, ...secondary] = featured;
  const github = profile.socials.find((s) => s.label === "GitHub");

  return (
    <Section
      id="work"
      index="01"
      label="Selected work"
      title="Systems & products"
      description="Selected engineering projects — structured around the problems solved, architectural decisions, and real trade-offs."
    >
      <Reveal>
        <BentoGrid>
          {flagship && (
            <BentoTile colSpan={2} rowSpan={2} elevated>
              <div className="flex flex-col gap-5">
                <div className="flex items-center justify-between gap-4">
                  <Label tone="accent">{statusLabels[flagship.status]}</Label>
                  <Label>{flagship.year}</Label>
                </div>

                <div className="flex flex-col gap-3">
                  <Heading as="h3" size="display-md">
                    {flagship.title}
                  </Heading>
                  <Text size="lead" tone="muted">
                    {flagship.tagline}
                  </Text>
                </div>

                <ul className="flex flex-col gap-2 border-t border-line-subtle pt-4">
                  {flagship.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex gap-2.5 text-sm text-foreground"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-2 size-1.5 shrink-0 bg-accent"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <ProjectDetailsToggle
                  label={
                    flagship.schemaPreview
                      ? "Inspect ERD & architecture"
                      : "Project details"
                  }
                  description={flagship.description}
                  schemaPreview={flagship.schemaPreview}
                />
              </div>

              <div className="flex flex-col gap-4 border-t border-line-subtle pt-5">
                <ul className="flex flex-wrap gap-2" aria-label="Tech stack">
                  {flagship.stack.map((tech) => (
                    <li
                      key={tech}
                      className="border border-line-subtle bg-surface-sunken px-2.5 py-1 font-mono text-label text-foreground"
                    >
                      {tech}
                    </li>
                  ))}
                </ul>

                {(flagship.links?.repo || flagship.links?.live) && (
                  <div className="flex flex-wrap gap-3">
                    {flagship.links.live && (
                      <ButtonLink
                        href={flagship.links.live}
                        external
                        size="sm"
                        variant="primary"
                      >
                        Live site
                      </ButtonLink>
                    )}
                    {flagship.links.repo && (
                      <ButtonLink
                        href={flagship.links.repo}
                        external
                        size="sm"
                        variant="secondary"
                      >
                        Source
                      </ButtonLink>
                    )}
                  </div>
                )}
              </div>
            </BentoTile>
          )}

          {secondary.map((project, idx) => (
            <BentoTile
              key={project.slug}
              tone={idx % 2 === 0 ? "sunken" : "surface"}
              colSpan={2}
              className="transition-[border-color,box-shadow] duration-200 hover:border-line"
            >
              <div className="flex flex-col gap-3">
                <div className="flex items-center justify-between gap-4">
                  <Label>{statusLabels[project.status]}</Label>
                  <Label>{project.year}</Label>
                </div>
                <Heading as="h3" size="heading">
                  {project.title}
                </Heading>
                <Text size="sm" tone="muted">
                  {project.tagline}
                </Text>
                <div className="pt-1">
                  <ProjectDetailsToggle
                    label="Architecture & details"
                    description={project.description}
                    highlights={project.highlights}
                  />
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 border-t border-line-subtle pt-4">
                <ul className="flex flex-wrap gap-2" aria-label="Tech stack">
                  {project.stack.map((tech) => (
                    <li
                      key={tech}
                      className="border border-line-subtle bg-background px-2 py-0.5 font-mono text-label text-foreground"
                    >
                      {tech}
                    </li>
                  ))}
                </ul>
                {(project.links?.live || project.links?.repo) && (
                  <div className="flex items-center gap-4">
                    {project.links.live && (
                      <a
                        href={project.links.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-mono text-label uppercase text-accent transition-colors hover:text-foreground"
                      >
                        <span>Live</span>
                        <ArrowUpRight aria-hidden="true" className="size-3.5" />
                        <span className="sr-only">
                          demo for {project.title} (opens in a new tab)
                        </span>
                      </a>
                    )}
                    {project.links.repo && (
                      <a
                        href={project.links.repo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-mono text-label uppercase text-foreground transition-colors hover:text-accent"
                      >
                        <span>Repo</span>
                        <ArrowUpRight aria-hidden="true" className="size-3.5" />
                        <span className="sr-only">
                          for {project.title} (opens in a new tab)
                        </span>
                      </a>
                    )}
                  </div>
                )}
              </div>
            </BentoTile>
          ))}

          {github && (
            <BentoLinkTile
              href={github.href}
              external
              tone="inverse"
              colSpan={4}
              className="min-h-0"
            >
              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                <div className="flex flex-col gap-1.5">
                  <Label tone="current" className="opacity-75">
                    Archive · {github.handle}
                  </Label>
                  <span className="font-display text-heading">
                    Explore repositories &amp; experiments on GitHub
                  </span>
                </div>
                <ArrowUpRight
                  aria-hidden="true"
                  className="size-8 shrink-0 transition-transform duration-200 ease-out-expo group-hover:-translate-y-1 group-hover:translate-x-1"
                />
              </div>
            </BentoLinkTile>
          )}
        </BentoGrid>
      </Reveal>
    </Section>
  );
}
