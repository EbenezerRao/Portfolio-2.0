"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  ArrowUpRight,
  Compass,
  Expand,
  FlaskConical,
  Lock,
  Wrench,
} from "lucide-react";

import { Section } from "@/components/layout/section";
import { Reveal } from "@/components/ui/reveal";
import { Heading, Label, Text } from "@/components/ui/typography";
import { labItems } from "@/content/lab";
import {
  LAB_PROJECT_CATEGORIES,
  labProjects,
} from "@/content/lab-projects";
import { LabProjectModal } from "@/features/home/lab-project-modal";
import { cn } from "@/lib/cn";
import type {
  LabCategory,
  LabProject,
  LabProjectCategory,
} from "@/types/editorial";

const LAB_TABS: readonly {
  id: "all" | LabCategory;
  label: string;
  icon: typeof FlaskConical;
}[] = [
  { id: "all", label: "All Lab", icon: FlaskConical },
  { id: "experiments", label: "Experiments", icon: FlaskConical },
  { id: "stack", label: "Tools & Stack", icon: Wrench },
  { id: "learning", label: "Exploring Next", icon: Compass },
];

export function EngineeringLabSection() {
  const [activeCategory, setActiveCategory] = useState<
    "All" | LabProjectCategory
  >("All");
  const [selectedProject, setSelectedProject] = useState<LabProject | null>(
    null,
  );
  const [activeTab, setActiveTab] = useState<"all" | LabCategory>("all");
  const prefersReducedMotion = useReducedMotion();

  const visibleProjects =
    activeCategory === "All"
      ? labProjects
      : labProjects.filter((p) => p.categories.includes(activeCategory));

  const visibleExperiments =
    activeTab === "all"
      ? labItems
      : labItems.filter((item) => item.category === activeTab);

  return (
    <Section
      id="lab"
      index="04"
      label="Engineering Lab"
      title="Builds, experiments & technical explorations"
      description="Hands-on engineering builds across applied machine learning, full-stack web applications, and PostgreSQL database engineering — alongside active technical explorations."
    >
      <Reveal>
        <div className="flex flex-col gap-14">
          {/* ================= AREA A: FEATURED BUILDS & PROJECT COLLECTION ================= */}
          <div className="flex flex-col gap-6">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div className="flex flex-col gap-1">
                <Label tone="accent">Featured Builds &amp; Project Collection</Label>
                <p className="text-sm text-muted">
                  Filter by engineering domain or inspect any project for
                  screenshots, architecture, and repository details.
                </p>
              </div>

              {/* Project category filter bar */}
              <div
                role="toolbar"
                aria-label="Filter Engineering Lab projects by category"
                className="flex flex-wrap gap-2"
              >
                {LAB_PROJECT_CATEGORIES.map((cat) => {
                  const isSelected = activeCategory === cat;
                  return (
                    <button
                      key={cat}
                      type="button"
                      aria-pressed={isSelected}
                      onClick={() => setActiveCategory(cat)}
                      className={cn(
                        "relative rounded-sm border px-3 py-1.5 font-mono text-label uppercase transition-colors",
                        isSelected
                          ? "border-line text-background"
                          : "border-line-subtle bg-surface text-muted hover:border-line hover:text-foreground",
                      )}
                    >
                      {isSelected && (
                        <motion.span
                          layoutId="lab-project-category-pill"
                          transition={
                            prefersReducedMotion
                              ? { duration: 0 }
                              : { type: "spring", stiffness: 420, damping: 32 }
                          }
                          className="absolute inset-0 rounded-[2px] bg-foreground"
                        />
                      )}
                      <span className="relative z-10">{cat}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Asymmetric curated project grid */}
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-12">
              <AnimatePresence mode="popLayout">
                {visibleProjects.map((project, idx) => {
                  const isLead = activeCategory === "All" && idx === 0;
                  const shownTech = project.technologies.slice(
                    0,
                    isLead ? 6 : 4,
                  );

                  return (
                    <motion.article
                      key={project.id}
                      layout={!prefersReducedMotion}
                      initial={
                        prefersReducedMotion ? false : { opacity: 0, y: 12 }
                      }
                      animate={{ opacity: 1, y: 0 }}
                      exit={
                        prefersReducedMotion
                          ? undefined
                          : { opacity: 0, scale: 0.98 }
                      }
                      transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                      className={cn(
                        "group flex flex-col overflow-hidden rounded-md border bg-surface transition-[transform,border-color,box-shadow] duration-200 ease-out-expo hover:-translate-y-0.5",
                        isLead
                          ? "border-[1.5px] border-line shadow-hard md:col-span-2 lg:col-span-7"
                          : idx === 1 && activeCategory === "All"
                            ? "border-line-subtle hover:border-line hover:shadow-hard-sm lg:col-span-5"
                            : "border-line-subtle hover:border-line hover:shadow-hard-sm lg:col-span-6",
                      )}
                    >
                      {/* Cover screenshot / visual */}
                      <button
                        type="button"
                        onClick={() => setSelectedProject(project)}
                        aria-label={`Inspect ${project.title} details and visuals`}
                        className={cn(
                          "relative w-full overflow-hidden border-b border-line-subtle bg-surface-sunken text-left",
                          isLead ? "aspect-[16/9]" : "aspect-[16/10]",
                        )}
                      >
                        <Image
                          src={project.coverImage}
                          alt={project.coverAlt}
                          fill
                          sizes={
                            isLead
                              ? "(max-width: 1024px) 100vw, 55vw"
                              : "(max-width: 768px) 100vw, 45vw"
                          }
                          className="object-cover transition-transform duration-500 ease-out-expo group-hover:scale-[1.03]"
                        />
                        <div className="absolute left-3 top-3 flex flex-wrap items-center gap-2">
                          <span className="rounded-sm border border-line bg-background/95 px-2.5 py-1 font-mono text-[0.6875rem] uppercase tracking-[0.06em] text-foreground backdrop-blur-xs">
                            {project.category}
                          </span>
                          {project.status && (
                            <span className="rounded-sm border border-line bg-foreground/90 px-2 py-1 font-mono text-[0.625rem] uppercase tracking-[0.06em] text-background backdrop-blur-xs">
                              {project.status}
                            </span>
                          )}
                        </div>
                        <span
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-line-subtle/60"
                        />
                      </button>

                      {/* Card body */}
                      <div className="flex flex-1 flex-col justify-between gap-5 p-5 sm:p-6">
                        <div className="flex flex-col gap-2.5">
                          <Heading
                            as="h3"
                            size={isLead ? "display-md" : "heading"}
                            className={!isLead ? "text-2xl" : undefined}
                          >
                            {project.title}
                          </Heading>
                          <Text
                            size={isLead ? "base" : "sm"}
                            tone="muted"
                            className="leading-relaxed"
                          >
                            {project.description}
                          </Text>
                        </div>

                        <div className="flex flex-col gap-4 border-t border-line-subtle pt-4">
                          <ul
                            className="flex flex-wrap gap-1.5"
                            aria-label="Key technologies"
                          >
                            {shownTech.map((tech) => (
                              <li
                                key={tech}
                                className="rounded-sm border border-line-subtle bg-surface-sunken px-2 py-0.5 font-mono text-[0.6875rem] text-foreground"
                              >
                                {tech}
                              </li>
                            ))}
                            {project.technologies.length > shownTech.length && (
                              <li className="rounded-sm border border-line-subtle bg-background px-2 py-0.5 font-mono text-[0.6875rem] text-muted">
                                +{project.technologies.length - shownTech.length}
                              </li>
                            )}
                          </ul>

                          <div className="flex flex-wrap items-center justify-between gap-3">
                            <button
                              type="button"
                              onClick={() => setSelectedProject(project)}
                              className="inline-flex items-center gap-2 rounded-sm border-[1.5px] border-line bg-background px-3 py-1.5 font-mono text-label uppercase text-foreground shadow-hard-sm transition-[translate,box-shadow,color] duration-150 hover:-translate-y-0.5 hover:text-accent hover:shadow-hard active:translate-0.5 active:shadow-none"
                            >
                              <Expand
                                aria-hidden="true"
                                className="size-3.5 text-accent"
                              />
                              <span>Inspect Project</span>
                            </button>

                            <div className="flex items-center gap-4">
                              {project.liveUrl && (
                                <a
                                  href={project.liveUrl}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="inline-flex items-center gap-1 font-mono text-label uppercase text-accent transition-colors hover:text-foreground"
                                >
                                  <span>Live Demo</span>
                                  <ArrowUpRight
                                    aria-hidden="true"
                                    className="size-3.5"
                                  />
                                  <span className="sr-only">
                                    for {project.title} (opens in a new tab)
                                  </span>
                                </a>
                              )}
                              <a
                                href={project.githubUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1 font-mono text-label uppercase text-foreground transition-colors hover:text-accent"
                              >
                                {project.isPrivateRepo && (
                                  <Lock
                                    aria-hidden="true"
                                    className="size-3 text-muted"
                                  />
                                )}
                                <span>GitHub</span>
                                <ArrowUpRight
                                  aria-hidden="true"
                                  className="size-3.5"
                                />
                                <span className="sr-only">
                                  repository for {project.title} (opens in a new
                                  tab)
                                </span>
                              </a>
                            </div>
                          </div>
                        </div>
                      </div>
                    </motion.article>
                  );
                })}
              </AnimatePresence>
            </div>

            {visibleProjects.length === 0 && (
              <div className="flex flex-col items-center justify-center gap-3 rounded-md border border-line-subtle bg-surface-sunken p-8 text-center">
                <Text size="sm" tone="muted">
                  No projects match this category yet.
                </Text>
                <button
                  type="button"
                  onClick={() => setActiveCategory("All")}
                  className="rounded-sm border border-line bg-surface px-3 py-1.5 font-mono text-label uppercase text-foreground transition-colors hover:text-accent"
                >
                  Show all projects
                </button>
              </div>
            )}
          </div>

          {/* ================= AREA B: TECHNICAL EXPLORATIONS (PRESERVED) ================= */}
          <div className="flex flex-col gap-6 border-t border-line-subtle pt-10">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div className="flex flex-col gap-1">
                <Label tone="accent">Technical Explorations</Label>
                <p className="text-sm text-muted">
                  Ongoing architecture experiments, daily-driver tools, and
                  topics I am actively studying.
                </p>
              </div>

              <div
                role="tablist"
                aria-label="Filter engineering lab explorations"
                className="flex flex-wrap gap-2"
              >
                {LAB_TABS.map(({ id, label, icon: Icon }) => {
                  const isSelected = activeTab === id;
                  return (
                    <button
                      key={id}
                      type="button"
                      role="tab"
                      aria-selected={isSelected}
                      onClick={() => setActiveTab(id)}
                      className={cn(
                        "relative inline-flex items-center gap-2 rounded-sm border px-3 py-1.5 font-mono text-label uppercase transition-colors",
                        isSelected
                          ? "border-line text-background"
                          : "border-line-subtle bg-surface text-muted hover:border-line hover:text-foreground",
                      )}
                    >
                      {isSelected && (
                        <motion.span
                          layoutId="lab-tab-pill"
                          transition={
                            prefersReducedMotion
                              ? { duration: 0 }
                              : { type: "spring", stiffness: 420, damping: 32 }
                          }
                          className="absolute inset-0 rounded-[2px] bg-foreground"
                        />
                      )}
                      <Icon
                        aria-hidden="true"
                        className="relative z-10 size-3.5"
                      />
                      <span className="relative z-10">{label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              <AnimatePresence mode="popLayout">
                {visibleExperiments.map((item) => (
                  <motion.article
                    key={item.id}
                    layout={!prefersReducedMotion}
                    initial={
                      prefersReducedMotion ? false : { opacity: 0, y: 10 }
                    }
                    animate={{ opacity: 1, y: 0 }}
                    exit={
                      prefersReducedMotion
                        ? undefined
                        : { opacity: 0, scale: 0.98 }
                    }
                    transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                    className="flex flex-col justify-between gap-5 rounded-md border border-line-subtle bg-surface p-5 transition-[border-color,box-shadow,translate] duration-200 hover:-translate-y-0.5 hover:border-line hover:shadow-hard-sm"
                  >
                    <div className="flex flex-col gap-3">
                      <div className="flex items-center justify-between gap-2">
                        <Label tone="accent">{item.status}</Label>
                        {item.isSample && (
                          <span className="font-mono text-[0.625rem] uppercase tracking-[0.06em] text-muted">
                            In progress
                          </span>
                        )}
                      </div>
                      <Heading as="h3" size="heading" className="text-xl">
                        {item.title}
                      </Heading>
                      <Text size="sm" tone="muted" className="leading-relaxed">
                        {item.summary}
                      </Text>
                      {(item.whyExplored || item.learned) && (
                        <dl className="flex flex-col gap-2 border-t border-line-subtle pt-3 text-xs leading-relaxed">
                          {item.whyExplored && (
                            <div>
                              <dt className="inline font-mono uppercase tracking-[0.06em] text-muted">
                                Why:{" "}
                              </dt>
                              <dd className="inline text-foreground/90">
                                {item.whyExplored}
                              </dd>
                            </div>
                          )}
                          {item.learned && (
                            <div>
                              <dt className="inline font-mono uppercase tracking-[0.06em] text-accent">
                                Learned:{" "}
                              </dt>
                              <dd className="inline text-foreground/90">
                                {item.learned}
                              </dd>
                            </div>
                          )}
                        </dl>
                      )}
                    </div>

                    <div className="flex flex-col gap-3 border-t border-line-subtle pt-3">
                      <ul className="flex flex-wrap gap-1.5">
                        {item.tags.map((tag) => (
                          <li
                            key={tag}
                            className="rounded-sm border border-line-subtle bg-surface-sunken px-2 py-0.5 font-mono text-[0.6875rem] text-foreground"
                          >
                            {tag}
                          </li>
                        ))}
                      </ul>
                      {item.link &&
                        (item.link.external ? (
                          <a
                            href={item.link.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex w-fit items-center gap-1 font-mono text-label uppercase text-foreground transition-colors hover:text-accent"
                          >
                            <span>{item.link.label}</span>
                            <ArrowUpRight
                              aria-hidden="true"
                              className="size-3.5"
                            />
                            <span className="sr-only">(opens in a new tab)</span>
                          </a>
                        ) : (
                          <Link
                            href={item.link.href}
                            className="inline-flex w-fit items-center gap-1 font-mono text-label uppercase text-accent transition-colors hover:text-foreground"
                          >
                            <span>{item.link.label}</span>
                            <ArrowUpRight
                              aria-hidden="true"
                              className="size-3.5"
                            />
                          </Link>
                        ))}
                    </div>
                  </motion.article>
                ))}
              </AnimatePresence>
            </div>

            {visibleProjects.length === 0 && (
              <div className="flex flex-col items-center justify-center gap-3 rounded-md border border-line-subtle bg-surface-sunken p-8 text-center">
                <Text size="sm" tone="muted">
                  No projects match this category yet.
                </Text>
                <button
                  type="button"
                  onClick={() => setActiveCategory("All")}
                  className="rounded-sm border border-line bg-surface px-3 py-1.5 font-mono text-label uppercase text-foreground transition-colors hover:text-accent"
                >
                  Show all projects
                </button>
              </div>
            )}
          </div>
        </div>
      </Reveal>

      <LabProjectModal
        key={selectedProject?.id ?? "closed"}
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </Section>
  );
}
