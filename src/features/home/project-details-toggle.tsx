"use client";

import { useId, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ChevronDown, Database } from "lucide-react";

import { cn } from "@/lib/cn";

type ProjectDetailsToggleProps = {
  label: string;
  description: string;
  highlights?: readonly string[];
  schemaPreview?: string;
};

const EASE_OUT_EXPO = [0.16, 1, 0.3, 1] as const;

/**
 * Expandable inline architecture & schema disclosure for project tiles.
 * Keeps cards scannable by default while rewarding visitors who want depth.
 */
export function ProjectDetailsToggle({
  label,
  description,
  highlights,
  schemaPreview,
}: ProjectDetailsToggleProps) {
  const [open, setOpen] = useState(false);
  const panelId = useId();
  const prefersReducedMotion = useReducedMotion();

  return (
    <div className="flex flex-col gap-3">
      <button
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((prev) => !prev)}
        className="group inline-flex w-fit items-center gap-2 rounded-sm border border-line-subtle bg-background px-3 py-1.5 font-mono text-label uppercase text-foreground transition-colors duration-150 hover:border-line hover:text-accent"
      >
        {schemaPreview && (
          <Database aria-hidden="true" className="size-3.5 text-accent" />
        )}
        <span>{open ? "Hide details" : label}</span>
        <ChevronDown
          aria-hidden="true"
          className={cn(
            "size-3.5 transition-transform duration-200 ease-out-expo",
            open && "rotate-180",
          )}
        />
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id={panelId}
            initial={prefersReducedMotion ? false : { opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={prefersReducedMotion ? undefined : { opacity: 0, height: 0 }}
            transition={{ duration: 0.28, ease: EASE_OUT_EXPO }}
            className="overflow-hidden"
          >
            <div className="flex flex-col gap-3 rounded-sm border border-line-subtle bg-background p-4">
              <p className="text-sm leading-relaxed text-muted">{description}</p>

              {highlights && highlights.length > 0 && (
                <ul className="flex flex-col gap-1.5 border-t border-line-subtle pt-3">
                  {highlights.map((item) => (
                    <li
                      key={item}
                      className="flex gap-2 text-xs leading-relaxed text-foreground"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-1.5 size-1.5 shrink-0 bg-accent"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              )}

              {schemaPreview && (
                <div className="overflow-x-auto rounded-sm border border-line-subtle bg-surface-sunken p-3">
                  <pre className="font-mono text-[0.6875rem] leading-relaxed text-foreground">
                    {schemaPreview}
                  </pre>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
