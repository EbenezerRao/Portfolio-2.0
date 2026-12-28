"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { AlertCircle, ArrowUpRight, Lock, X } from "lucide-react";

import { ButtonLink } from "@/components/ui/button";
import { Heading, Label, Text } from "@/components/ui/typography";
import { cn } from "@/lib/cn";
import type { LabProject } from "@/types/editorial";

type LabProjectModalProps = {
  project: LabProject | null;
  onClose: () => void;
};

export function LabProjectModal({ project, onClose }: LabProjectModalProps) {
  const prefersReducedMotion = useReducedMotion();
  const [activeShotIdx, setActiveShotIdx] = useState(0);

  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [project, onClose]);

  const screenshots = project?.screenshots ?? [];
  const activeShot = screenshots[activeShotIdx] ?? screenshots[0];

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="lab-modal-title"
          initial={prefersReducedMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={prefersReducedMotion ? undefined : { opacity: 0 }}
          transition={{ duration: 0.18 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-backdrop p-4 backdrop-blur-[2px]"
        >
          <motion.div
            key={project.id}
            initial={
              prefersReducedMotion ? false : { opacity: 0, y: 16, scale: 0.98 }
            }
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={
              prefersReducedMotion ? undefined : { opacity: 0, y: 12, scale: 0.98 }
            }
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="flex max-h-[88dvh] w-full max-w-3xl flex-col overflow-hidden rounded-md border-[1.5px] border-line bg-surface shadow-hard"
          >
            {/* Header bar */}
            <div className="flex items-center justify-between gap-4 border-b border-line-subtle bg-surface-sunken px-6 py-4">
              <div className="flex flex-wrap items-center gap-2.5">
                <Label tone="accent">{project.category}</Label>
                {project.status && (
                  <>
                    <span aria-hidden="true" className="text-muted">
                      ·
                    </span>
                    <Label>{project.status}</Label>
                  </>
                )}
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close project detail view"
                className="inline-flex size-8 items-center justify-center rounded-sm border border-line-subtle bg-surface text-foreground transition-colors hover:border-line hover:text-accent"
              >
                <X aria-hidden="true" className="size-4" />
              </button>
            </div>

            {/* Scrollable body */}
            <div className="flex flex-col gap-6 overflow-y-auto p-6">
              <div className="flex flex-col gap-2">
                <Heading id="lab-modal-title" as="h3" size="display-md">
                  {project.title}
                </Heading>
                <Text size="lead" tone="muted">
                  {project.overview}
                </Text>
              </div>

              {/* Visual Gallery */}
              {screenshots.length > 0 && activeShot ? (
                <div className="flex flex-col gap-3">
                  <Label tone="default">
                    Visual Gallery ({activeShotIdx + 1} / {screenshots.length})
                  </Label>
                  <div className="relative aspect-[16/9] w-full overflow-hidden rounded-md border border-line-subtle bg-surface-sunken ring-1 ring-inset ring-line-subtle/60">
                    <Image
                      src={activeShot.src}
                      alt={activeShot.alt}
                      fill
                      sizes="(max-width: 768px) 100vw, 720px"
                      className="bg-surface-sunken object-contain"
                    />
                  </div>
                  <p className="font-mono text-xs text-muted">
                    {activeShot.caption}
                  </p>
                  {screenshots.length > 1 && (
                    <div className="flex flex-wrap gap-2">
                      {screenshots.map((shot, idx) => (
                        <button
                          key={shot.src}
                          type="button"
                          onClick={() => setActiveShotIdx(idx)}
                          className={cn(
                            "rounded-sm border px-2.5 py-1 font-mono text-[0.6875rem] uppercase transition-colors",
                            idx === activeShotIdx
                              ? "border-line bg-foreground text-background"
                              : "border-line-subtle bg-surface-sunken text-muted hover:border-line hover:text-foreground",
                          )}
                        >
                          0{idx + 1} · {shot.caption.split("—")[0].split("with")[0].trim()}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <div className="relative aspect-[16/9] w-full overflow-hidden rounded-md border border-line-subtle bg-surface-sunken">
                  <Image
                    src={project.coverImage}
                    alt={project.coverAlt}
                    fill
                    sizes="(max-width: 768px) 100vw, 720px"
                    className="object-cover"
                  />
                </div>
              )}

              {/* Key Features */}
              <div className="flex flex-col gap-2.5 border-t border-line-subtle pt-5">
                <Label tone="accent">Key Features</Label>
                <ul className="flex flex-col gap-2">
                  {project.features.map((feat) => (
                    <li
                      key={feat}
                      className="flex gap-2.5 text-sm leading-relaxed text-foreground"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-2 size-1.5 shrink-0 bg-accent"
                      />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Engineering Details */}
              <div className="flex flex-col gap-2.5 border-t border-line-subtle pt-5">
                <Label tone="accent">Engineering Details</Label>
                <ul className="flex flex-col gap-2">
                  {project.engineeringDetails.map((detail) => (
                    <li
                      key={detail}
                      className="flex gap-2.5 text-sm leading-relaxed text-muted"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-2 size-1.5 shrink-0 bg-line"
                      />
                      <span>{detail}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Optional SQL / code excerpt */}
              {project.codePreview && (
                <div className="flex flex-col gap-2 border-t border-line-subtle pt-5">
                  <Label>{project.codePreview.label}</Label>
                  <div className="overflow-x-auto rounded-sm border border-line-subtle bg-surface-sunken p-4">
                    <pre className="font-mono text-xs leading-relaxed text-foreground">
                      <code>{project.codePreview.code}</code>
                    </pre>
                  </div>
                </div>
              )}

              {/* Scope & Evaluation Notes (when documented) */}
              {project.limitationsOrNotes &&
                project.limitationsOrNotes.length > 0 && (
                  <div className="flex flex-col gap-2 rounded-sm border border-line-subtle bg-surface-sunken p-4">
                    <span className="inline-flex items-center gap-1.5 font-mono text-label uppercase text-foreground">
                      <AlertCircle
                        aria-hidden="true"
                        className="size-3.5 text-accent"
                      />
                      Documented Scope &amp; Limitations
                    </span>
                    <ul className="flex flex-col gap-1.5">
                      {project.limitationsOrNotes.map((note) => (
                        <li
                          key={note}
                          className="text-xs leading-relaxed text-muted"
                        >
                          • {note}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

              {/* Technology Stack */}
              <div className="flex flex-col gap-2 border-t border-line-subtle pt-5">
                <Label>Technology Stack</Label>
                <ul className="flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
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

            {/* Footer links */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line-subtle bg-surface-sunken px-6 py-4">
              {project.isPrivateRepo ? (
                <span className="inline-flex items-center gap-1.5 font-mono text-xs text-muted">
                  <Lock aria-hidden="true" className="size-3.5" />
                  Private GitHub repository
                </span>
              ) : (
                <span className="font-mono text-xs text-muted">
                  Inspect full source &amp; README on GitHub
                </span>
              )}

              <div className="flex flex-wrap gap-3">
                {project.liveUrl && (
                  <ButtonLink
                    href={project.liveUrl}
                    external
                    size="sm"
                    variant="accent"
                  >
                    Live Demo
                  </ButtonLink>
                )}
                <ButtonLink
                  href={project.githubUrl}
                  external
                  size="sm"
                  variant="primary"
                >
                  View GitHub Repository
                  <ArrowUpRight aria-hidden="true" className="size-3.5" />
                </ButtonLink>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
