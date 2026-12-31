"use client";

import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowRight } from "lucide-react";

import { Heading, Label, Text } from "@/components/ui/typography";
import { cn } from "@/lib/cn";
import type { CapabilityGroup, Project } from "@/types/portfolio";

const METHODOLOGY_STEPS = [
  { step: "01", title: "Problem Understanding", detail: "Clarify constraints, users, and failure modes." },
  { step: "02", title: "Architecture", detail: "Model data, boundaries, and contracts first." },
  { step: "03", title: "Implementation", detail: "Ship clean, typed, modular code." },
  { step: "04", title: "Testing", detail: "Verify edge cases, types, lint, and builds." },
  { step: "05", title: "Deployment", detail: "Automate CI checks and reliable releases." },
  { step: "06", title: "Iteration", detail: "Measure real behavior and refine." },
] as const;

type SkillsShowcaseProps = {
  groups: readonly CapabilityGroup[];
  projects: readonly Project[];
};

export function SkillsShowcase({ groups, projects }: SkillsShowcaseProps) {
  const [activeGroupId, setActiveGroupId] = useState<string>("all");
  const [selectedSkill, setSelectedSkill] = useState<string | null>(null);
  const prefersReducedMotion = useReducedMotion();

  const visibleGroups =
    activeGroupId === "all"
      ? groups
      : groups.filter((g) => g.id === activeGroupId);

  const matchingProjects = selectedSkill
    ? projects.filter((p) =>
        p.stack.some(
          (t) =>
            t.toLowerCase() === selectedSkill.toLowerCase() ||
            t.toLowerCase().includes(selectedSkill.toLowerCase()) ||
            selectedSkill.toLowerCase().includes(t.toLowerCase()),
        ),
      )
    : [];

  return (
    <div className="flex flex-col gap-6">
      {/* Category filter tabs */}
      <div
        role="tablist"
        aria-label="Filter capability domains"
        className="flex flex-wrap gap-2"
      >
        <button
          type="button"
          role="tab"
          aria-selected={activeGroupId === "all"}
          onClick={() => {
            setActiveGroupId("all");
            setSelectedSkill(null);
          }}
          className={cn(
            "relative rounded-sm border px-3 py-1.5 font-mono text-label uppercase transition-colors",
            activeGroupId === "all"
              ? "border-line text-background"
              : "border-line-subtle bg-surface text-muted hover:border-line hover:text-foreground",
          )}
        >
          {activeGroupId === "all" && (
            <motion.span
              layoutId="skills-tab-pill"
              transition={
                prefersReducedMotion
                  ? { duration: 0 }
                  : { type: "spring", stiffness: 420, damping: 32 }
              }
              className="absolute inset-0 rounded-[2px] bg-foreground"
            />
          )}
          <span className="relative z-10">All domains</span>
        </button>

        {groups.map((group, idx) => {
          const isSelected = activeGroupId === group.id;
          return (
            <button
              key={group.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => {
                setActiveGroupId(group.id);
                setSelectedSkill(null);
              }}
              className={cn(
                "relative rounded-sm border px-3 py-1.5 font-mono text-label uppercase transition-colors",
                isSelected
                  ? "border-line text-background"
                  : "border-line-subtle bg-surface text-muted hover:border-line hover:text-foreground",
              )}
            >
              {isSelected && (
                <motion.span
                  layoutId="skills-tab-pill"
                  transition={
                    prefersReducedMotion
                      ? { duration: 0 }
                      : { type: "spring", stiffness: 420, damping: 32 }
                  }
                  className="absolute inset-0 rounded-[2px] bg-foreground"
                />
              )}
              <span className="relative z-10">
                0{idx + 1} · {group.title.split(" · ")[0]}
              </span>
            </button>
          );
        })}
      </div>

      {/* Interactive capability cards */}
      <div
        className={cn(
          "grid gap-4",
          visibleGroups.length === 1 ? "md:grid-cols-1" : "md:grid-cols-3",
        )}
      >
        <AnimatePresence mode="popLayout">
          {visibleGroups.map((group, idx) => (
            <motion.article
              key={group.id}
              layout={!prefersReducedMotion}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReducedMotion ? undefined : { opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col justify-between gap-6 rounded-md border border-line-subtle bg-surface p-6 transition-colors hover:border-line sm:p-7"
            >
              <div className="flex flex-col gap-3">
                <Label tone="accent">0{idx + 1}</Label>
                <Heading as="h3" size="heading">
                  {group.title}
                </Heading>
                <Text size="sm" tone="muted">
                  {group.description}
                </Text>

                {(group.philosophy || group.tradeoff) && (
                  <dl className="flex flex-col gap-2 border-t border-line-subtle pt-3 text-xs leading-relaxed">
                    {group.philosophy && (
                      <div>
                        <dt className="inline font-mono uppercase tracking-[0.06em] text-accent">
                          Principle:{" "}
                        </dt>
                        <dd className="inline text-foreground/90">
                          {group.philosophy}
                        </dd>
                      </div>
                    )}
                    {group.tradeoff && (
                      <div>
                        <dt className="inline font-mono uppercase tracking-[0.06em] text-muted">
                          Trade-off:{" "}
                        </dt>
                        <dd className="inline text-muted">{group.tradeoff}</dd>
                      </div>
                    )}
                  </dl>
                )}

                {group.exampleProject && (
                  <Link
                    href={group.exampleProject.href}
                    className="inline-flex w-fit items-center gap-1.5 font-mono text-label uppercase text-foreground transition-colors hover:text-accent"
                  >
                    <span>Applied in {group.exampleProject.title}</span>
                    <ArrowRight aria-hidden="true" className="size-3.5" />
                  </Link>
                )}
              </div>

              <div className="flex flex-col gap-2.5 border-t border-line-subtle pt-4">
                <Label>Click a skill to see matching projects</Label>
                <div className="flex flex-wrap gap-2">
                  {group.items.map((item) => {
                    const isPicked = selectedSkill === item;
                    return (
                      <button
                        key={item}
                        type="button"
                        aria-pressed={isPicked}
                        onClick={() =>
                          setSelectedSkill((prev) =>
                            prev === item ? null : item,
                          )
                        }
                        className={cn(
                          "rounded-sm border px-2.5 py-1 font-mono text-label transition-all duration-150",
                          isPicked
                            ? "border-accent bg-accent text-accent-foreground shadow-hard-sm"
                            : "border-line-subtle bg-surface-sunken text-foreground hover:-translate-y-0.5 hover:border-line",
                        )}
                      >
                        {item}
                      </button>
                    );
                  })}
                </div>
              </div>
            </motion.article>
          ))}
        </AnimatePresence>
      </div>

      {/* Live skill-to-project cross-reference strip */}
      <AnimatePresence>
        {selectedSkill && (
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? undefined : { opacity: 0, y: 6 }}
            aria-live="polite"
            className="flex flex-wrap items-center justify-between gap-4 rounded-md border-[1.5px] border-line bg-surface-sunken px-5 py-4"
          >
            <div className="flex flex-col gap-1">
              <Label tone="accent">Skill Focus · {selectedSkill}</Label>
              {matchingProjects.length > 0 ? (
                <p className="text-sm text-foreground">
                  Used in:{" "}
                  <strong className="font-semibold">
                    {matchingProjects.map((p) => p.title).join(", ")}
                  </strong>
                </p>
              ) : (
                <p className="text-sm text-muted">
                  Core part of my engineering toolkit across production builds
                  and prototypes.
                </p>
              )}
            </div>
            <button
              type="button"
              onClick={() => setSelectedSkill(null)}
              className="font-mono text-label uppercase text-muted underline-offset-4 hover:text-foreground hover:underline"
            >
              Clear
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 6-Stage Engineering Methodology */}
      <div className="flex flex-col gap-4 rounded-md border border-line-subtle bg-surface-sunken p-5 sm:p-6">
        <Label tone="accent">Engineering Process</Label>
        <ol className="grid gap-3 sm:grid-cols-2 lg:grid-cols-6">
          {METHODOLOGY_STEPS.map((item) => (
            <li
              key={item.step}
              className="flex flex-col gap-1.5 rounded-sm border border-line-subtle bg-surface p-3.5"
            >
              <span className="font-mono text-xs font-semibold text-accent">
                {item.step}
              </span>
              <p className="font-sans text-sm font-semibold text-foreground">
                {item.title}
              </p>
              <p className="text-xs leading-relaxed text-muted">
                {item.detail}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
