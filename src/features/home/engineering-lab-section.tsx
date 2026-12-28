"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Compass, FlaskConical, Wrench } from "lucide-react";

import { Section } from "@/components/layout/section";
import { Reveal } from "@/components/ui/reveal";
import { Heading, Label, Text } from "@/components/ui/typography";
import { labItems } from "@/content/lab";
import { cn } from "@/lib/cn";
import type { LabCategory } from "@/types/editorial";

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
  const [activeTab, setActiveTab] = useState<"all" | LabCategory>("all");
  const prefersReducedMotion = useReducedMotion();

  const visible =
    activeTab === "all"
      ? labItems
      : labItems.filter((item) => item.category === activeTab);

  return (
    <Section
      id="lab"
      index="04"
      label="Engineering Lab"
      title="Experiments, tools & what’s next"
      description="A living workbench of active technical experiments, daily-driver tools, and areas I am actively exploring."
    >
      <Reveal>
        <div className="flex flex-col gap-6">
          <div
            role="tablist"
            aria-label="Filter engineering lab items"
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
                  <Icon aria-hidden="true" className="relative z-10 size-3.5" />
                  <span className="relative z-10">{label}</span>
                </button>
              );
            })}
          </div>

          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            <AnimatePresence mode="popLayout">
              {visible.map((item) => (
                <motion.article
                  key={item.id}
                  layout={!prefersReducedMotion}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReducedMotion ? undefined : { opacity: 0, scale: 0.98 }}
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
                  </div>

                  <ul className="flex flex-wrap gap-1.5 border-t border-line-subtle pt-3">
                    {item.tags.map((tag) => (
                      <li
                        key={tag}
                        className="rounded-sm border border-line-subtle bg-surface-sunken px-2 py-0.5 font-mono text-[0.6875rem] text-foreground"
                      >
                        {tag}
                      </li>
                    ))}
                  </ul>
                </motion.article>
              ))}
            </AnimatePresence>
          </div>
        </div>
      </Reveal>
    </Section>
  );
}
