"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowRight, ArrowUpRight, Database, Expand, X } from "lucide-react";

import { BentoGrid, BentoLinkTile } from "@/components/ui/bento";
import { ButtonLink } from "@/components/ui/button";
import { Heading, Label, Text } from "@/components/ui/typography";
import { cn } from "@/lib/cn";
import type { Project, ProjectStatus } from "@/types/portfolio";

const statusLabels: Record<ProjectStatus, string> = {
  shipped: "Shipped",
  "in-progress": "In progress",
  archived: "Archived",
};

const FILTER_TAGS = [
  "All",
  "React Native",
  "FastAPI",
  "PostgreSQL",
  "React.js",
  "MongoDB",
] as const;

type ProjectExplorerProps = {
  projects: readonly Project[];
  githubHref?: string;
  githubHandle?: string;
};

export function ProjectExplorer({
  projects,
  githubHref,
  githubHandle,
}: ProjectExplorerProps) {
  const [activeFilter, setActiveFilter] = useState<string>("All");
  const [selectedSlug, setSelectedSlug] = useState<string | null>(null);
  const prefersReducedMotion = useReducedMotion();

  const filtered =
    activeFilter === "All"
      ? projects
      : projects.filter((p) => p.stack.includes(activeFilter));

  const selectedProject =
    projects.find((p) => p.slug === selectedSlug) ?? null;

  useEffect(() => {
    if (!selectedProject) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSelectedSlug(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedProject]);

  return (
    <div className="flex flex-col gap-6">
      {/* Interactive stack filter bar */}
      <div
        role="toolbar"
        aria-label="Filter projects by technology"
        className="flex flex-wrap items-center gap-2"
      >
        {FILTER_TAGS.map((tag) => {
          const isSelected = activeFilter === tag;
          const count =
            tag === "All"
              ? projects.length
              : projects.filter((p) => p.stack.includes(tag)).length;

          return (
            <button
              key={tag}
              type="button"
              aria-pressed={isSelected}
              onClick={() => setActiveFilter(tag)}
              className={cn(
                "relative inline-flex items-center gap-2 rounded-sm border px-3 py-1.5 font-mono text-label uppercase transition-colors duration-150",
                isSelected
                  ? "border-line text-background"
                  : "border-line-subtle bg-surface text-muted hover:border-line hover:text-foreground",
              )}
            >
              {isSelected && (
                <motion.span
                  layoutId="work-filter-pill"
                  transition={
                    prefersReducedMotion
                      ? { duration: 0 }
                      : { type: "spring", stiffness: 420, damping: 32 }
                  }
                  className="absolute inset-0 rounded-[2px] bg-foreground"
                />
              )}
              <span className="relative z-10">{tag}</span>
              <span
                className={cn(
                  "relative z-10 text-[0.625rem]",
                  isSelected ? "opacity-75" : "text-muted",
                )}
              >
                {count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Asymmetric Bento Grid */}
      <BentoGrid>
        {filtered.map((project, idx) => {
          const isFlagship = activeFilter === "All" && idx === 0;
          return (
            <motion.article
              key={project.slug}
              layout={!prefersReducedMotion}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              className={cn(
                "group flex flex-col justify-between gap-6 rounded-md border p-5 transition-[transform,border-color,box-shadow] duration-200 ease-out-expo hover:-translate-y-0.5 sm:p-6",
                isFlagship
                  ? "border-[1.5px] border-line bg-surface shadow-hard sm:col-span-2 sm:row-span-2"
                  : idx % 2 === 1
                    ? "border-line-subtle bg-surface-sunken hover:border-line hover:shadow-hard-sm sm:col-span-2"
                    : "border-line-subtle bg-surface hover:border-line hover:shadow-hard-sm sm:col-span-2",
              )}
            >
              <div className="flex flex-col gap-4">
                <div className="flex items-center justify-between gap-4">
                  <span className="inline-flex items-center gap-2">
                    <span
                      aria-hidden="true"
                      className={cn(
                        "size-2 rounded-full",
                        project.status === "shipped"
                          ? "bg-success"
                          : "bg-accent",
                      )}
                    />
                    <Label tone={project.status === "shipped" ? "default" : "accent"}>
                      {statusLabels[project.status]}
                    </Label>
                  </span>
                  <Label>{project.year}</Label>
                </div>

                <div className="flex flex-col gap-2">
                  <Heading
                    as="h3"
                    size={isFlagship ? "display-md" : "heading"}
                  >
                    {project.title}
                  </Heading>
                  <Text size={isFlagship ? "lead" : "sm"} tone="muted">
                    {project.tagline}
                  </Text>
                </div>

                {isFlagship && (
                  <ul className="flex flex-col gap-2 border-t border-line-subtle pt-4">
                    {project.highlights.map((item) => (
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
                )}
              </div>

              <div className="flex flex-col gap-4 border-t border-line-subtle pt-4">
                <ul className="flex flex-wrap gap-1.5" aria-label="Tech stack">
                  {project.stack.map((tech) => (
                    <li
                      key={tech}
                      className={cn(
                        "rounded-sm border px-2 py-0.5 font-mono text-[0.6875rem]",
                        activeFilter === tech
                          ? "border-accent bg-accent/15 text-foreground"
                          : "border-line-subtle bg-background text-foreground",
                      )}
                    >
                      {tech}
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => setSelectedSlug(project.slug)}
                    className="inline-flex items-center gap-2 rounded-sm border-[1.5px] border-line bg-background px-3 py-1.5 font-mono text-label uppercase text-foreground shadow-hard-sm transition-[translate,box-shadow,color] duration-150 hover:-translate-y-0.5 hover:text-accent hover:shadow-hard active:translate-0.5 active:shadow-none"
                  >
                    {project.schemaPreview ? (
                      <Database aria-hidden="true" className="size-3.5 text-accent" />
                    ) : (
                      <Expand aria-hidden="true" className="size-3.5 text-accent" />
                    )}
                    <span>
                      {project.schemaPreview ? "Inspect ERD & details" : "Inspect project"}
                    </span>
                  </button>

                  <div className="flex items-center gap-4">
                    <Link
                      href={`/projects/${project.slug}`}
                      className="inline-flex items-center gap-1 font-mono text-label uppercase text-foreground transition-colors hover:text-accent"
                    >
                      <span>Case Study</span>
                      <ArrowRight aria-hidden="true" className="size-3.5" />
                    </Link>
                    {project.links?.live && (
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
                    {project.links?.repo && (
                      <a
                        href={project.links.repo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-mono text-label uppercase text-foreground transition-colors hover:text-accent"
                      >
                        <span>Source</span>
                        <ArrowUpRight aria-hidden="true" className="size-3.5" />
                        <span className="sr-only">
                          code for {project.title} (opens in a new tab)
                        </span>
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </motion.article>
          );
        })}

        {githubHref && githubHandle && (
          <BentoLinkTile
            href={githubHref}
            external
            tone="inverse"
            colSpan={4}
            className="min-h-0"
          >
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
              <div className="flex flex-col gap-1.5">
                <Label tone="current" className="opacity-75">
                  Archive · {githubHandle}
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

      {/* Interactive Project Inspector Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            initial={prefersReducedMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={prefersReducedMotion ? undefined : { opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={() => setSelectedSlug(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-foreground/45 p-4 backdrop-blur-[2px]"
          >
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 16, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={prefersReducedMotion ? undefined : { opacity: 0, y: 12, scale: 0.98 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="flex max-h-[85dvh] w-full max-w-2xl flex-col overflow-hidden rounded-md border-[1.5px] border-line bg-surface shadow-hard"
            >
              <div className="flex items-center justify-between border-b border-line-subtle bg-surface-sunken px-6 py-4">
                <div className="flex items-center gap-3">
                  <Label tone="accent">{statusLabels[selectedProject.status]}</Label>
                  <span aria-hidden="true" className="text-muted">·</span>
                  <Label>{selectedProject.year}</Label>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedSlug(null)}
                  aria-label="Close project details"
                  className="inline-flex size-8 items-center justify-center rounded-sm border border-line-subtle bg-surface text-foreground transition-colors hover:border-line hover:text-accent"
                >
                  <X aria-hidden="true" className="size-4" />
                </button>
              </div>

              <div className="flex flex-col gap-5 overflow-y-auto p-6">
                <div className="flex flex-col gap-2">
                  <Heading id="project-modal-title" as="h3" size="display-md">
                    {selectedProject.title}
                  </Heading>
                  <Text size="lead" tone="muted">
                    {selectedProject.tagline}
                  </Text>
                </div>

                <Text className="leading-relaxed">
                  {selectedProject.description}
                </Text>

                <div className="flex flex-col gap-2 border-t border-line-subtle pt-4">
                  <Label tone="default">Engineering Highlights</Label>
                  <ul className="flex flex-col gap-2">
                    {selectedProject.highlights.map((item) => (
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
                </div>

                {selectedProject.schemaPreview && (
                  <div className="flex flex-col gap-2 border-t border-line-subtle pt-4">
                    <Label tone="accent">Database Schema · ERD Overview</Label>
                    <div className="overflow-x-auto rounded-sm border border-line-subtle bg-surface-sunken p-4">
                      <pre className="font-mono text-xs leading-relaxed text-foreground">
                        {selectedProject.schemaPreview}
                      </pre>
                    </div>
                  </div>
                )}

                <div className="flex flex-col gap-2 border-t border-line-subtle pt-4">
                  <Label>Tech Stack</Label>
                  <ul className="flex flex-wrap gap-2">
                    {selectedProject.stack.map((tech) => (
                      <li
                        key={tech}
                        className="rounded-sm border border-line-subtle bg-surface-sunken px-2.5 py-1 font-mono text-label text-foreground"
                      >
                        {tech}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line-subtle bg-surface-sunken px-6 py-4">
                <ButtonLink
                  href={`/projects/${selectedProject.slug}`}
                  size="sm"
                  variant="secondary"
                >
                  Full Case Study
                  <ArrowRight aria-hidden="true" className="size-3.5" />
                </ButtonLink>
                <div className="flex flex-wrap gap-3">
                  {selectedProject.links?.live && (
                    <ButtonLink
                      href={selectedProject.links.live}
                      external
                      size="sm"
                      variant="accent"
                    >
                      Live Demo
                    </ButtonLink>
                  )}
                  {selectedProject.links?.repo && (
                    <ButtonLink
                      href={selectedProject.links.repo}
                      external
                      size="sm"
                      variant="primary"
                    >
                      View Source
                    </ButtonLink>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
