"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";

import { Heading, Label, Text } from "@/components/ui/typography";
import { cn } from "@/lib/cn";
import type { CapabilityGroup, Project } from "@/types/portfolio";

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
    </div>
  );
}
