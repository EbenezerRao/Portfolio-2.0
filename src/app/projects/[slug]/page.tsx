import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";

import { Container } from "@/components/layout/container";
import { ButtonLink } from "@/components/ui/button";
import { Heading, Label, Text } from "@/components/ui/typography";
import { projects } from "@/content/portfolio";

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) return { title: "Project not found" };
  return {
    title: `${project.title} — Case Study`,
    description: project.tagline,
  };
}

export default async function ProjectCaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const idx = projects.findIndex((p) => p.slug === slug);
  const project = projects[idx];
  if (!project) notFound();

  const nextProject = projects[(idx + 1) % projects.length];
  const cs = project.caseStudy;

  return (
    <Container as="main" className="py-10 sm:py-14">
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <Link
          href="/#work"
          className="inline-flex items-center gap-2 font-mono text-label uppercase text-muted transition-colors hover:text-foreground"
        >
          <ArrowLeft aria-hidden="true" className="size-3.5" />
          Back to selected work
        </Link>

        <div className="flex flex-wrap gap-3">
          {project.links?.live && (
            <ButtonLink href={project.links.live} external size="sm" variant="accent">
              Live Demo
            </ButtonLink>
          )}
          {project.links?.repo && (
            <ButtonLink href={project.links.repo} external size="sm" variant="primary">
              View Source
            </ButtonLink>
          )}
        </div>
      </div>

      {/* Header */}
      <header className="flex flex-col gap-5 border-b border-line-subtle pb-10">
        <div className="flex flex-wrap items-center gap-3">
          <Label tone="accent">
            {project.category ?? "Engineering Case Study"}
          </Label>
          <span aria-hidden="true" className="text-muted">·</span>
          <Label>{project.year}</Label>
          <span aria-hidden="true" className="text-muted">·</span>
          <Label tone="default">{project.status}</Label>
        </div>

        <Heading as="h1" size="display-lg">
          {project.title}
        </Heading>

        <Text size="lead" tone="muted" className="max-w-prose">
          {project.tagline}
        </Text>

        <ul className="flex flex-wrap gap-2 pt-1" aria-label="Tech stack">
          {project.stack.map((tech) => (
            <li
              key={tech}
              className="rounded-sm border border-line-subtle bg-surface px-2.5 py-1 font-mono text-label text-foreground"
            >
              {tech}
            </li>
          ))}
        </ul>
      </header>

      {/* Case Study Grid */}
      {cs && (
        <div className="mt-10 grid gap-8 lg:grid-cols-12">
          <section className="flex flex-col gap-3 rounded-md border border-line-subtle bg-surface p-6 lg:col-span-6">
            <Label tone="accent">01 · Problem Statement</Label>
            <Text className="leading-relaxed">{cs.problem}</Text>
          </section>

          <section className="flex flex-col gap-3 rounded-md border border-line-subtle bg-surface p-6 lg:col-span-6">
            <Label tone="accent">02 · Technical Approach</Label>
            <Text className="leading-relaxed">{cs.approach}</Text>
          </section>

          <section className="flex flex-col gap-4 rounded-md border-[1.5px] border-line bg-surface p-6 shadow-hard-sm lg:col-span-12">
            <Label tone="accent">03 · Architecture</Label>
            <Text className="max-w-prose leading-relaxed">{cs.architecture}</Text>
            {project.schemaPreview && (
              <div className="overflow-x-auto rounded-sm border border-line-subtle bg-surface-sunken p-4">
                <pre className="font-mono text-xs leading-relaxed text-foreground">
                  {project.schemaPreview}
                </pre>
              </div>
            )}
          </section>

          <section className="flex flex-col gap-3 rounded-md border border-line-subtle bg-surface p-6 lg:col-span-12">
            <Label tone="accent">04 · My Contribution</Label>
            <Text className="max-w-prose leading-relaxed">{cs.myContribution}</Text>
          </section>

          <section className="flex flex-col gap-3 rounded-md border border-line-subtle bg-surface p-6 lg:col-span-6">
            <Label tone="accent">05 · Technology Choices</Label>
            <ul className="flex flex-col gap-2.5">
              {cs.technologyChoices.map((item) => (
                <li key={item} className="flex gap-2.5 text-sm leading-relaxed text-foreground">
                  <span aria-hidden="true" className="mt-2 size-1.5 shrink-0 bg-accent" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="flex flex-col gap-3 rounded-md border border-line-subtle bg-surface p-6 lg:col-span-6">
            <Label tone="accent">06 · Engineering Challenges &amp; Trade-offs</Label>
            <ul className="flex flex-col gap-2.5">
              {cs.tradeoffs.map((item) => (
                <li key={item} className="flex gap-2.5 text-sm leading-relaxed text-foreground">
                  <span aria-hidden="true" className="mt-2 size-1.5 shrink-0 bg-line" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="flex flex-col gap-3 rounded-md border border-line-subtle bg-surface-sunken p-6 lg:col-span-12">
            <Label tone="accent">07 · Results &amp; Learnings</Label>
            <ul className="flex flex-col gap-2.5">
              {cs.results.map((item) => (
                <li key={item} className="flex gap-2.5 text-sm leading-relaxed text-foreground">
                  <span aria-hidden="true" className="mt-2 size-1.5 shrink-0 bg-success" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>
        </div>
      )}

      {/* Next project */}
      {nextProject && nextProject.slug !== project.slug && (
        <div className="mt-14 border-t border-line-subtle pt-10">
          <Link
            href={`/projects/${nextProject.slug}`}
            className="group flex flex-wrap items-center justify-between gap-4 rounded-md border-[1.5px] border-line bg-surface p-6 shadow-hard-sm transition-[translate,box-shadow] duration-200 hover:-translate-y-0.5 hover:shadow-hard"
          >
            <div className="flex flex-col gap-1">
              <Label tone="muted">Next Case Study</Label>
              <span className="font-display text-2xl text-foreground transition-colors group-hover:text-accent">
                {nextProject.title}
              </span>
            </div>
            <ArrowRight
              aria-hidden="true"
              className="size-6 text-foreground transition-transform duration-200 group-hover:translate-x-1 group-hover:text-accent"
            />
          </Link>
        </div>
      )}
    </Container>
  );
}
