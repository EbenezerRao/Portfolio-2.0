"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Database, Layers, Server, Smartphone } from "lucide-react";

import { Label } from "@/components/ui/typography";
import { cn } from "@/lib/cn";

const FOCUS_TABS = [
  {
    id: "mobile",
    label: "Mobile",
    icon: Smartphone,
    title: "React Native & Expo",
    summary:
      "Cross-platform iOS & Android apps engineered from Figma prototypes with smooth 60fps gestures and predictable state.",
    tags: ["React Native", "Expo", "TypeScript", "Redux Toolkit"],
    example: "KaryaSetu Mobile App",
  },
  {
    id: "backend",
    label: "Backend",
    icon: Server,
    title: "FastAPI & Python",
    summary:
      "Async REST architectures with strict Pydantic contracts, JWT auth, org-level roles, and automatic OpenAPI specs.",
    tags: ["FastAPI", "Python", "Pydantic", "JWT Auth", "Docker"],
    example: "KaryaSetu Core API",
  },
  {
    id: "data",
    label: "Data",
    icon: Database,
    title: "PostgreSQL & Modeling",
    summary:
      "3NF relational schemas, indexed queries, Alembic migrations, Row-Level Security, and MongoDB/Redis layers.",
    tags: ["PostgreSQL", "SQLAlchemy", "Alembic", "Redis", "MongoDB"],
    example: "3NF Multi-Tenant Schema",
  },
] as const;

const METRICS = [
  { value: "3+", label: "Years" },
  { value: "10+", label: "Shipped" },
  { value: "2", label: "Communities" },
] as const;

export function HeroWorkbench({
  location,
  githubHref,
  githubHandle,
}: {
  location: string;
  githubHref?: string;
  githubHandle?: string;
}) {
  const [activeId, setActiveId] = useState<(typeof FOCUS_TABS)[number]["id"]>("mobile");
  const prefersReducedMotion = useReducedMotion();
  const active = FOCUS_TABS.find((t) => t.id === activeId) ?? FOCUS_TABS[0];
  const ActiveIcon = active.icon;

  return (
    <aside
      aria-label="Interactive architecture focus switcher"
      className="flex flex-col overflow-hidden rounded-md border-[1.5px] border-line bg-surface shadow-hard"
    >
      {/* Top chrome bar */}
      <div className="flex items-center justify-between border-b border-line-subtle bg-surface-sunken px-4 py-3">
        <span className="inline-flex items-center gap-2 font-mono text-label uppercase text-foreground">
          <Layers aria-hidden="true" className="size-3.5 text-accent" />
          System Focus
        </span>
        <Label tone="muted">Interactive</Label>
      </div>

      {/* Interactive layer switcher */}
      <div
        role="tablist"
        aria-label="Engineering focus areas"
        className="grid grid-cols-3 border-b border-line-subtle bg-background p-1.5"
      >
        {FOCUS_TABS.map((tab) => {
          const Icon = tab.icon;
          const isSelected = tab.id === activeId;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => setActiveId(tab.id)}
              className={cn(
                "relative flex items-center justify-center gap-1.5 rounded-sm px-2 py-2 font-mono text-label uppercase transition-colors",
                isSelected
                  ? "text-background"
                  : "text-muted hover:text-foreground",
              )}
            >
              {isSelected && (
                <motion.span
                  layoutId="hero-focus-pill"
                  transition={
                    prefersReducedMotion
                      ? { duration: 0 }
                      : { type: "spring", stiffness: 420, damping: 32 }
                  }
                  className="absolute inset-0 rounded-sm bg-foreground"
                />
              )}
              <Icon aria-hidden="true" className="relative z-10 size-3.5" />
              <span className="relative z-10">{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Animated tab panel */}
      <div role="tabpanel" className="min-h-[12.5rem] p-5">
        <AnimatePresence mode="wait">
          <motion.div
            key={active.id}
            initial={prefersReducedMotion ? false : { opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? undefined : { opacity: 0, y: -6 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col gap-3.5"
          >
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="grid size-7 place-items-center rounded-sm bg-accent/15 text-accent">
                  <ActiveIcon aria-hidden="true" className="size-4" />
                </span>
                <p className="font-sans text-base font-semibold text-foreground">
                  {active.title}
                </p>
              </div>
              <span className="font-mono text-[0.625rem] uppercase tracking-[0.08em] text-accent">
                {active.example}
              </span>
            </div>

            <p className="text-sm leading-relaxed text-muted">
              {active.summary}
            </p>

            <ul className="flex flex-wrap gap-1.5 pt-1" aria-label="Core technologies">
              {active.tags.map((tag) => (
                <li
                  key={tag}
                  className="rounded-sm border border-line-subtle bg-surface-sunken px-2 py-0.5 font-mono text-[0.6875rem] text-foreground"
                >
                  {tag}
                </li>
              ))}
            </ul>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Location + GitHub row */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-line-subtle bg-background px-5 py-3 text-xs">
        <span className="font-mono text-[0.6875rem] text-muted">{location}</span>
        {githubHref && githubHandle && (
          <a
            href={githubHref}
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono text-[0.6875rem] text-foreground underline decoration-line-subtle underline-offset-4 transition-colors hover:text-accent hover:decoration-accent"
          >
            {githubHandle}
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        )}
      </div>

      {/* Verified metrics strip */}
      <dl className="grid grid-cols-3 divide-x divide-line-subtle border-t border-line-subtle bg-surface-sunken">
        {METRICS.map((m) => (
          <div key={m.label} className="flex flex-col gap-0.5 px-3 py-3 text-center">
            <dd className="font-mono text-lg font-semibold text-foreground">
              {m.value}
            </dd>
            <dt className="font-mono text-[0.625rem] uppercase tracking-[0.08em] text-muted">
              {m.label}
            </dt>
          </div>
        ))}
      </dl>
    </aside>
  );
}
