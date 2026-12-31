"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowUpRight, Calendar, MapPin } from "lucide-react";

import { Heading, Label, Text } from "@/components/ui/typography";
import { cn } from "@/lib/cn";
import type { ExperienceItem, JourneyCategory } from "@/types/portfolio";

type ExperienceTimelineProps = {
  items: readonly ExperienceItem[];
};

const CATEGORIES: readonly ("All" | JourneyCategory)[] = [
  "All",
  "Community",
  "Open Source",
  "Milestones",
];

/**
 * Interactive My Journey timeline with category filtering and selectable
 * chronological rail.
 */
export function ExperienceTimeline({ items }: ExperienceTimelineProps) {
  const [category, setCategory] = useState<"All" | JourneyCategory>("All");
  const [activeId, setActiveId] = useState<string>(items[0]?.id ?? "");
  const prefersReducedMotion = useReducedMotion();

  const filtered =
    category === "All"
      ? items
      : items.filter((item) => item.category === category);

  const active =
    filtered.find((i) => i.id === activeId) ?? filtered[0] ?? items[0];

  if (!active) return null;

  return (
    <div className="flex flex-col gap-6">
      {/* Category filter bar */}
      <div
        role="toolbar"
        aria-label="Filter journey by category"
        className="flex flex-wrap gap-2"
      >
        {CATEGORIES.map((cat) => {
          const isSelected = category === cat;
          return (
            <button
              key={cat}
              type="button"
              aria-pressed={isSelected}
              onClick={() => {
                setCategory(cat);
                const first =
                  cat === "All"
                    ? items[0]
                    : items.find((i) => i.category === cat);
                if (first) setActiveId(first.id);
              }}
              className={cn(
                "rounded-sm border px-3 py-1.5 font-mono text-label uppercase transition-colors",
                isSelected
                  ? "border-line bg-foreground text-background"
                  : "border-line-subtle bg-surface text-muted hover:border-line hover:text-foreground",
              )}
            >
              {cat}
            </button>
          );
        })}
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        {/* Interactive timeline selector rail */}
        <div
          role="tablist"
          aria-label="Journey milestones and leadership roles"
          className="flex flex-col gap-3 lg:col-span-5"
        >
          {filtered.map((item, idx) => {
            const isSelected = item.id === active.id;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveId(item.id)}
                className={cn(
                  "relative flex flex-col gap-2 rounded-md border p-5 text-left transition-[border-color,background-color,box-shadow,translate] duration-200",
                  isSelected
                    ? "border-[1.5px] border-line bg-surface shadow-hard-sm"
                    : "border-line-subtle bg-surface-sunken/60 hover:border-line hover:bg-surface",
                )}
              >
                {isSelected && (
                  <motion.span
                    layoutId="timeline-active-rail"
                    transition={
                      prefersReducedMotion
                        ? { duration: 0 }
                        : { type: "spring", stiffness: 420, damping: 32 }
                    }
                    aria-hidden="true"
                    className="absolute inset-y-3 left-0 w-1 rounded-r-full bg-accent"
                  />
                )}
                <div className="flex items-center justify-between gap-2 pl-2">
                  <Label tone={isSelected ? "accent" : "muted"}>
                    0{idx + 1} · {item.period}
                  </Label>
                  <span className="rounded-sm border border-line-subtle bg-background px-2 py-0.5 font-mono text-[0.625rem] uppercase text-muted">
                    {item.category}
                  </span>
                </div>
                <p className="pl-2 font-display text-xl font-semibold text-foreground">
                  {item.organization}
                </p>
                <p className="pl-2 font-mono text-label uppercase text-muted">
                  {item.role}
                </p>
              </button>
            );
          })}
        </div>

        {/* Active role detail panel */}
        <div
          role="tabpanel"
          aria-live="polite"
          className="rounded-md border-[1.5px] border-line bg-surface p-6 shadow-hard sm:p-8 lg:col-span-7"
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={active.id}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReducedMotion ? undefined : { opacity: 0, y: -8 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col gap-5"
            >
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line-subtle pb-4">
                <div className="flex flex-col gap-1">
                  <Label tone="accent">{active.organization}</Label>
                  <Heading as="h3" size="heading">
                    {active.role}
                  </Heading>
                </div>
                <div className="flex flex-col items-start gap-1 text-xs text-muted sm:items-end">
                  <span className="inline-flex items-center gap-1.5 font-mono">
                    <Calendar aria-hidden="true" className="size-3.5 text-accent" />
                    {active.period}
                  </span>
                  {active.location && (
                    <span className="inline-flex items-center gap-1.5 font-mono">
                      <MapPin aria-hidden="true" className="size-3.5 text-accent" />
                      {active.location}
                    </span>
                  )}
                </div>
              </div>

              <Text tone="muted" className="leading-relaxed">
                {active.summary}
              </Text>

              <div className="flex flex-col gap-2.5">
                <Label tone="default">Key Impact</Label>
                <ul className="flex flex-col gap-2">
                  {active.highlights.map((highlight) => (
                    <li
                      key={highlight}
                      className="flex gap-2.5 text-sm text-foreground"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-2 size-1.5 shrink-0 bg-accent"
                      />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <ul
                className="flex flex-wrap gap-2 border-t border-line-subtle pt-4"
                aria-label="Focus areas"
              >
                {active.stack.map((tag) => (
                  <li
                    key={tag}
                    className="rounded-sm border border-line-subtle bg-surface-sunken px-2.5 py-1 font-mono text-label text-foreground"
                  >
                    {tag}
                  </li>
                ))}
              </ul>

              {active.links && active.links.length > 0 && (
                <div className="flex flex-wrap gap-4 border-t border-line-subtle pt-4">
                  {active.links.map((link) => (
                    <a
                      key={link.href}
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 font-mono text-label uppercase text-accent transition-colors hover:text-foreground"
                    >
                      <span>{link.label}</span>
                      <ArrowUpRight aria-hidden="true" className="size-3.5" />
                      <span className="sr-only">(opens in a new tab)</span>
                    </a>
                  ))}
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
