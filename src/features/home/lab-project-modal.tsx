"use client";

import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  AlertCircle,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Lock,
  Maximize2,
  X,
} from "lucide-react";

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
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const screenshots = project?.screenshots ?? [];
  const hasMultipleShots = screenshots.length > 1;
  const activeShot = screenshots[activeShotIdx] ?? screenshots[0];

  const goPrev = useCallback(() => {
    if (screenshots.length <= 1) return;
    setActiveShotIdx((prev) =>
      prev === 0 ? screenshots.length - 1 : prev - 1,
    );
  }, [screenshots.length]);

  const goNext = useCallback(() => {
    if (screenshots.length <= 1) return;
    setActiveShotIdx((prev) =>
      prev === screenshots.length - 1 ? 0 : prev + 1,
    );
  }, [screenshots.length]);

  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (lightboxOpen) {
          setLightboxOpen(false);
        } else {
          onClose();
        }
        return;
      }
      if (screenshots.length > 1) {
        if (e.key === "ArrowLeft") {
          e.preventDefault();
          goPrev();
        } else if (e.key === "ArrowRight") {
          e.preventDefault();
          goNext();
        }
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [project, lightboxOpen, onClose, screenshots.length, goPrev, goNext]);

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
          className="fixed inset-0 z-50 flex items-center justify-center bg-backdrop p-3 backdrop-blur-[2px] sm:p-6"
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
            className="flex max-h-[90dvh] w-full max-w-4xl flex-col overflow-hidden rounded-md border-[1.5px] border-line bg-surface shadow-hard"
          >
            {/* Header bar */}
            <div className="flex items-center justify-between gap-4 border-b border-line-subtle bg-surface-sunken px-5 py-4 sm:px-7">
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

            {/* Independently scrollable case-study body */}
            <div className="flex flex-col gap-7 overflow-y-auto px-5 py-6 sm:px-7 sm:py-7">
              {/* Overview */}
              <div className="flex flex-col gap-2.5">
                <Heading id="lab-modal-title" as="h3" size="display-md">
                  {project.title}
                </Heading>
                <Text size="lead" tone="muted" className="leading-relaxed">
                  {project.overview}
                </Text>
              </div>

              {/* Visual Gallery (click-to-enlarge + prev/next + keyboard nav) */}
              {screenshots.length > 0 && activeShot ? (
                <div className="flex flex-col gap-3">
                  <div className="flex items-center justify-between gap-3">
                    <Label tone="default">
                      Visual Gallery · {activeShotIdx + 1} / {screenshots.length}
                    </Label>
                    <button
                      type="button"
                      onClick={() => setLightboxOpen(true)}
                      className="inline-flex items-center gap-1.5 font-mono text-label uppercase text-muted transition-colors hover:text-accent"
                    >
                      <Maximize2 aria-hidden="true" className="size-3.5" />
                      <span>Enlarge</span>
                    </button>
                  </div>

                  <div className="relative aspect-[16/9] w-full overflow-hidden rounded-md border border-line-subtle bg-surface-sunken ring-1 ring-inset ring-line-subtle/60">
                    <button
                      type="button"
                      onClick={() => setLightboxOpen(true)}
                      aria-label={`Open full-screen preview: ${activeShot.caption}`}
                      className="relative h-full w-full cursor-zoom-in"
                    >
                      <Image
                        src={activeShot.src}
                        alt={activeShot.alt}
                        fill
                        sizes="(max-width: 1024px) 100vw, 840px"
                        className="bg-surface-sunken object-contain p-1"
                      />
                    </button>

                    {hasMultipleShots && (
                      <>
                        <button
                          type="button"
                          onClick={goPrev}
                          aria-label="Previous screenshot"
                          className="absolute left-3 top-1/2 inline-flex size-9 -translate-y-1/2 items-center justify-center rounded-sm border border-line bg-background/90 text-foreground shadow-hard-sm transition-colors hover:text-accent"
                        >
                          <ChevronLeft aria-hidden="true" className="size-4" />
                        </button>
                        <button
                          type="button"
                          onClick={goNext}
                          aria-label="Next screenshot"
                          className="absolute right-3 top-1/2 inline-flex size-9 -translate-y-1/2 items-center justify-center rounded-sm border border-line bg-background/90 text-foreground shadow-hard-sm transition-colors hover:text-accent"
                        >
                          <ChevronRight aria-hidden="true" className="size-4" />
                        </button>
                      </>
                    )}
                  </div>

                  <p className="font-mono text-xs leading-relaxed text-muted">
                    {activeShot.caption}
                  </p>

                  {hasMultipleShots && (
                    <div className="flex flex-wrap gap-2">
                      {screenshots.map((shot, idx) => (
                        <button
                          key={shot.src}
                          type="button"
                          aria-pressed={idx === activeShotIdx}
                          onClick={() => setActiveShotIdx(idx)}
                          className={cn(
                            "rounded-sm border px-2.5 py-1 font-mono text-xs transition-colors",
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
                <div className="relative aspect-[16/9] w-full overflow-hidden rounded-md border border-line-subtle bg-surface-sunken ring-1 ring-inset ring-line-subtle/60">
                  <Image
                    src={project.coverImage}
                    alt={project.coverAlt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 840px"
                    className="object-contain bg-surface-sunken"
                  />
                </div>
              )}

              {/* Problem & Solution */}
              {(project.problem || project.solution) && (
                <div className="grid gap-4 border-t border-line-subtle pt-6 sm:grid-cols-2">
                  {project.problem && (
                    <div className="flex flex-col gap-2 rounded-sm border border-line-subtle bg-background p-4">
                      <Label tone="accent">Problem</Label>
                      <p className="text-sm leading-relaxed text-foreground/90">
                        {project.problem}
                      </p>
                    </div>
                  )}
                  {project.solution && (
                    <div className="flex flex-col gap-2 rounded-sm border border-line-subtle bg-background p-4">
                      <Label tone="accent">Solution</Label>
                      <p className="text-sm leading-relaxed text-foreground/90">
                        {project.solution}
                      </p>
                    </div>
                  )}
                </div>
              )}

              {/* Key Features */}
              <div className="flex flex-col gap-3 border-t border-line-subtle pt-6">
                <Label tone="accent">Key Features</Label>
                <ul className="flex flex-col gap-2.5">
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

              {/* Architecture & My Contribution */}
              {(project.architecture || project.myContribution) && (
                <div className="grid gap-4 border-t border-line-subtle pt-6 sm:grid-cols-2">
                  {project.architecture && (
                    <div className="flex flex-col gap-2">
                      <Label tone="accent">System Architecture</Label>
                      <p className="text-sm leading-relaxed text-muted">
                        {project.architecture}
                      </p>
                    </div>
                  )}
                  {project.myContribution && (
                    <div className="flex flex-col gap-2">
                      <Label tone="accent">My Contribution</Label>
                      <p className="text-sm leading-relaxed text-muted">
                        {project.myContribution}
                      </p>
                    </div>
                  )}
                </div>
              )}

              {/* Engineering Details */}
              <div className="flex flex-col gap-3 border-t border-line-subtle pt-6">
                <Label tone="accent">Implementation &amp; Engineering Details</Label>
                <ul className="flex flex-col gap-2.5">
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

              {/* Engineering Challenges (when documented) */}
              {project.challenges && project.challenges.length > 0 && (
                <div className="flex flex-col gap-3 border-t border-line-subtle pt-6">
                  <Label tone="accent">Technical Challenges &amp; Decisions</Label>
                  <ul className="flex flex-col gap-2">
                    {project.challenges.map((ch) => (
                      <li
                        key={ch}
                        className="flex gap-2.5 text-sm leading-relaxed text-muted"
                      >
                        <span
                          aria-hidden="true"
                          className="mt-2 size-1.5 shrink-0 bg-accent"
                        />
                        <span>{ch}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Optional SQL / code excerpt */}
              {project.codePreview && (
                <div className="flex flex-col gap-2 border-t border-line-subtle pt-6">
                  <Label>{project.codePreview.label}</Label>
                  <div className="overflow-x-auto rounded-sm border border-line-subtle bg-surface-sunken p-4">
                    <pre className="font-mono text-xs leading-relaxed text-foreground">
                      <code>{project.codePreview.code}</code>
                    </pre>
                  </div>
                </div>
              )}

              {/* Results & Evaluation */}
              {project.results && project.results.length > 0 && (
                <div className="flex flex-col gap-2.5 border-t border-line-subtle pt-6">
                  <Label tone="accent">Results &amp; Evaluation</Label>
                  <ul className="flex flex-col gap-2">
                    {project.results.map((res) => (
                      <li
                        key={res}
                        className="flex gap-2.5 text-sm leading-relaxed text-foreground"
                      >
                        <span
                          aria-hidden="true"
                          className="mt-2 size-1.5 shrink-0 bg-success"
                        />
                        <span>{res}</span>
                      </li>
                    ))}
                  </ul>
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
                    <ul className="flex flex-col gap-2">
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
              <div className="flex flex-col gap-2.5 border-t border-line-subtle pt-6">
                <Label>Technology Stack</Label>
                <ul className="flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <li
                      key={tech}
                      className="rounded-sm border border-line-subtle bg-surface-sunken px-2.5 py-1 font-mono text-xs text-foreground"
                    >
                      {tech}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Footer links */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line-subtle bg-surface-sunken px-5 py-4 sm:px-7">
              {project.isPrivateRepo ? (
                <span className="inline-flex items-center gap-1.5 font-mono text-xs text-muted">
                  <Lock aria-hidden="true" className="size-3.5" />
                  Private GitHub repository
                </span>
              ) : (
                <span className="font-mono text-xs text-muted">
                  Inspect source &amp; README on GitHub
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

          {/* Full-screen Lightbox for enlarged screenshots */}
          {lightboxOpen && activeShot && (
            <div
              role="dialog"
              aria-modal="true"
              aria-label={`Enlarged screenshot: ${activeShot.caption}`}
              onClick={(e) => {
                e.stopPropagation();
                setLightboxOpen(false);
              }}
              className="fixed inset-0 z-[60] flex flex-col items-center justify-center gap-4 bg-backdrop p-4 backdrop-blur-md sm:p-8"
            >
              <div
                onClick={(e) => e.stopPropagation()}
                className="relative flex w-full max-w-6xl flex-col gap-3 rounded-md border-[1.5px] border-line bg-surface p-3 shadow-hard sm:p-4"
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="font-mono text-xs text-muted">
                    {activeShotIdx + 1} / {screenshots.length} · {activeShot.caption}
                  </span>
                  <button
                    type="button"
                    onClick={() => setLightboxOpen(false)}
                    aria-label="Close enlarged image"
                    className="inline-flex size-8 items-center justify-center rounded-sm border border-line-subtle bg-surface-sunken text-foreground hover:border-line hover:text-accent"
                  >
                    <X aria-hidden="true" className="size-4" />
                  </button>
                </div>

                <div className="relative h-[70dvh] w-full overflow-hidden rounded-sm bg-surface-sunken">
                  <Image
                    src={activeShot.src}
                    alt={activeShot.alt}
                    fill
                    sizes="95vw"
                    className="object-contain"
                  />
                  {hasMultipleShots && (
                    <>
                      <button
                        type="button"
                        onClick={goPrev}
                        aria-label="Previous screenshot"
                        className="absolute left-3 top-1/2 inline-flex size-10 -translate-y-1/2 items-center justify-center rounded-sm border border-line bg-background/95 text-foreground shadow-hard-sm hover:text-accent"
                      >
                        <ChevronLeft aria-hidden="true" className="size-5" />
                      </button>
                      <button
                        type="button"
                        onClick={goNext}
                        aria-label="Next screenshot"
                        className="absolute right-3 top-1/2 inline-flex size-10 -translate-y-1/2 items-center justify-center rounded-sm border border-line bg-background/95 text-foreground shadow-hard-sm hover:text-accent"
                      >
                        <ChevronRight aria-hidden="true" className="size-5" />
                      </button>
                    </>
                  )}
                </div>
              </div>
            </div>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
