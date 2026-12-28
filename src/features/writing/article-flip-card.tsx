"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { useReducedMotion } from "motion/react";
import { ArrowUpRight, BookOpen, Clock, RotateCw } from "lucide-react";

import { Label } from "@/components/ui/typography";
import { cn } from "@/lib/cn";
import type { Article } from "@/types/editorial";

type ArticleFlipCardProps = {
  article: Article;
  featured?: boolean;
};

function getPlatformCtaLabel(article: Article): string {
  if (article.externalSource) {
    const source = article.externalSource.trim();
    if (source.toLowerCase() === "diff") return "Read the full article on Diff";
    return `Continue reading on ${source}`;
  }
  if (!article.externalUrl) {
    return article.isSample
      ? "External publication link pending"
      : "Read the full article";
  }
  try {
    const host = new URL(article.externalUrl).hostname.toLowerCase();
    if (host.includes("medium.com")) return "Continue reading on Medium";
    if (host.includes("diff.wikimedia.org")) return "Read the full article on Diff";
    if (host.includes("dev.to")) return "Continue reading on DEV";
    if (host.includes("hashnode")) return "Continue reading on Hashnode";
    if (host.includes("substack.com")) return "Continue reading on Substack";
    return `Continue reading on ${host.replace(/^www\./, "")}`;
  } catch {
    return "Continue reading on external platform";
  }
}

/**
 * Interactive 3D editorial flip card with blurred "READ MORE ↗" cover overlay.
 *
 * Interaction model:
 * - Desktop hover (or mobile tap on the cover image) blurs, darkens, and fades
 *   the cover image and reveals a prominent centered "READ MORE ↗" overlay with
 *   the publishing platform label.
 * - Clicking/tapping "Flip for summary" triggers the 3D 180° flip to the back
 *   face (summary, tags, Read More CTA, and "Flip back").
 * - Keyboard accessible (no nested links) and reduced-motion safe.
 */
export function ArticleFlipCard({
  article,
  featured = false,
}: ArticleFlipCardProps) {
  const [isFlipped, setIsFlipped] = useState(false);
  const [overlayOpen, setOverlayOpen] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  const isExternal = Boolean(article.externalUrl);
  const href = article.externalUrl ?? `/writing/${article.slug}`;
  const platformLabel = getPlatformCtaLabel(article);

  return (
    <article
      onMouseLeave={() => setOverlayOpen(false)}
      className={cn(
        "group relative [perspective:1200px]",
        featured ? "min-h-[26rem] sm:min-h-[27rem]" : "min-h-[24rem]",
      )}
    >
      <div
        className={cn(
          "relative h-full w-full",
          prefersReducedMotion
            ? "transition-opacity duration-200"
            : "transition-transform duration-500 ease-out-expo [transform-style:preserve-3d]",
          !prefersReducedMotion && isFlipped && "[transform:rotateY(180deg)]",
        )}
      >
        {/* ======================== FRONT FACE ======================== */}
        <div
          aria-hidden={isFlipped}
          className={cn(
            "flex h-full flex-col overflow-hidden rounded-md border-[1.5px] border-line bg-surface shadow-hard-sm [backface-visibility:hidden]",
            prefersReducedMotion && isFlipped && "pointer-events-none opacity-0",
          )}
        >
          {/* Cover image with blurred & faded READ MORE overlay */}
          <div
            onClick={() => setOverlayOpen((prev) => !prev)}
            className="relative aspect-[16/10] w-full cursor-pointer overflow-hidden border-b border-line-subtle bg-foreground"
          >
            <Image
              src={article.coverImage}
              alt={article.coverAlt}
              fill
              sizes={
                featured
                  ? "(max-width: 1024px) 100vw, 55vw"
                  : "(max-width: 768px) 100vw, 33vw"
              }
              className={cn(
                "object-cover transition-[transform,filter,opacity] duration-300 ease-out-expo",
                !prefersReducedMotion &&
                  "group-hover:scale-105 group-hover:blur-md group-focus-within:blur-md",
                "group-hover:opacity-40 group-focus-within:opacity-40",
                overlayOpen &&
                  (prefersReducedMotion
                    ? "opacity-40"
                    : "scale-105 opacity-40 blur-md"),
              )}
            />

            {/* Category & platform badges (fade slightly when overlay opens) */}
            <div
              className={cn(
                "absolute left-3 top-3 z-10 flex flex-wrap items-center gap-2 transition-opacity duration-200",
                "group-hover:opacity-25",
                overlayOpen && "opacity-25",
              )}
            >
              <span className="rounded-sm border border-line bg-background/95 px-2.5 py-1 font-mono text-[0.6875rem] uppercase tracking-[0.06em] text-foreground">
                {article.category}
              </span>
              {isExternal && article.externalSource && (
                <span className="rounded-sm border border-line bg-foreground/90 px-2 py-1 font-mono text-[0.625rem] uppercase tracking-[0.06em] text-background">
                  {article.externalSource} ↗
                </span>
              )}
              {article.isSample && (
                <span className="rounded-sm bg-accent px-2 py-1 font-mono text-[0.625rem] uppercase tracking-[0.06em] text-accent-foreground">
                  Sample draft
                </span>
              )}
            </div>

            {/* Blurred & darkened READ MORE overlay */}
            <div
              className={cn(
                "absolute inset-0 z-20 flex flex-col items-center justify-center gap-3 bg-foreground/60 p-6 text-center backdrop-blur-sm transition-[opacity,transform] duration-300 ease-out-expo",
                "pointer-events-none opacity-0 group-hover:pointer-events-auto group-hover:opacity-100 group-focus-within:pointer-events-auto group-focus-within:opacity-100",
                overlayOpen && "pointer-events-auto opacity-100",
              )}
            >
              <div
                onClick={(e) => e.stopPropagation()}
                className={cn(
                  "flex flex-col items-center gap-2.5 transition-transform duration-300 ease-out-expo",
                  !prefersReducedMotion &&
                    "translate-y-2 group-hover:translate-y-0 group-focus-within:translate-y-0",
                  !prefersReducedMotion && overlayOpen && "translate-y-0",
                )}
              >
                {isExternal ? (
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    tabIndex={isFlipped ? -1 : 0}
                    className="inline-flex h-11 items-center gap-2 rounded-sm border-[1.5px] border-background bg-accent px-5 font-mono text-xs font-semibold uppercase tracking-[0.12em] text-accent-foreground shadow-hard-sm transition-[translate,box-shadow,opacity] duration-150 hover:-translate-y-0.5 hover:opacity-95"
                  >
                    <span>READ MORE</span>
                    <ArrowUpRight aria-hidden="true" className="size-4" />
                    <span className="sr-only">
                      — {article.title} ({platformLabel}, opens in a new tab)
                    </span>
                  </a>
                ) : (
                  <Link
                    href={href}
                    tabIndex={isFlipped ? -1 : 0}
                    className="inline-flex h-11 items-center gap-2 rounded-sm border-[1.5px] border-background bg-accent px-5 font-mono text-xs font-semibold uppercase tracking-[0.12em] text-accent-foreground shadow-hard-sm transition-[translate,box-shadow,opacity] duration-150 hover:-translate-y-0.5 hover:opacity-95"
                  >
                    <span>READ MORE</span>
                    <ArrowUpRight aria-hidden="true" className="size-4" />
                  </Link>
                )}

                <span className="rounded-sm bg-foreground/75 px-3 py-1 font-mono text-[0.6875rem] tracking-[0.04em] text-background">
                  {platformLabel}
                </span>
              </div>
            </div>
          </div>

          {/* Front body */}
          <div className="flex flex-1 flex-col justify-between gap-4 p-5">
            <div className="flex flex-col gap-2.5">
              <div className="flex items-center gap-3 font-mono text-[0.6875rem] uppercase tracking-[0.06em] text-muted">
                <span>{article.publishedAt}</span>
                <span aria-hidden="true">·</span>
                <span className="inline-flex items-center gap-1">
                  <Clock aria-hidden="true" className="size-3" />
                  {article.readingTime}
                </span>
              </div>

              <h3
                className={cn(
                  "font-display leading-tight text-foreground",
                  featured ? "text-2xl sm:text-3xl" : "text-xl",
                )}
              >
                {article.title}
              </h3>
            </div>

            <div className="flex items-center justify-between gap-3 border-t border-line-subtle pt-3">
              <button
                type="button"
                aria-pressed={isFlipped}
                tabIndex={isFlipped ? -1 : 0}
                onClick={() => {
                  setOverlayOpen(false);
                  setIsFlipped(true);
                }}
                className="inline-flex items-center gap-1.5 font-mono text-label uppercase text-muted transition-colors hover:text-accent"
              >
                <RotateCw aria-hidden="true" className="size-3.5 text-accent" />
                <span>Flip for summary</span>
              </button>

              {isExternal ? (
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  tabIndex={isFlipped ? -1 : 0}
                  className="inline-flex items-center gap-1 font-mono text-label uppercase text-foreground transition-colors hover:text-accent"
                >
                  <span>Read More</span>
                  <ArrowUpRight aria-hidden="true" className="size-3.5" />
                  <span className="sr-only">
                    {article.title} ({platformLabel}, opens in a new tab)
                  </span>
                </a>
              ) : (
                <Link
                  href={href}
                  tabIndex={isFlipped ? -1 : 0}
                  className="inline-flex items-center gap-1 font-mono text-label uppercase text-foreground transition-colors hover:text-accent"
                >
                  <span>Read</span>
                  <BookOpen aria-hidden="true" className="size-3.5" />
                </Link>
              )}
            </div>
          </div>
        </div>

        {/* ======================== BACK FACE ======================== */}
        <div
          aria-hidden={!isFlipped}
          className={cn(
            "absolute inset-0 flex h-full flex-col justify-between gap-5 overflow-hidden rounded-md border-[1.5px] border-line bg-foreground p-6 text-background shadow-hard [backface-visibility:hidden]",
            !prefersReducedMotion && "[transform:rotateY(180deg)]",
            prefersReducedMotion &&
              !isFlipped &&
              "pointer-events-none opacity-0",
          )}
        >
          {/* Subtle blurred cover backdrop on back face */}
          <div aria-hidden="true" className="pointer-events-none absolute inset-0">
            <Image
              src={article.coverImage}
              alt=""
              fill
              sizes="(max-width: 768px) 100vw, 45vw"
              className={cn(
                "scale-105 object-cover opacity-20",
                !prefersReducedMotion && "blur-md",
              )}
            />
            <div className="absolute inset-0 bg-foreground/80 backdrop-blur-md" />
          </div>

          <div className="relative z-10 flex flex-col gap-3">
            <div className="flex items-center justify-between gap-3">
              <Label tone="current" className="text-accent">
                {article.category}
              </Label>
              <span className="font-mono text-[0.6875rem] uppercase tracking-[0.06em] opacity-70">
                {article.publishedAt}
              </span>
            </div>

            <h3 className="font-display text-xl leading-snug sm:text-2xl">
              {article.title}
            </h3>

            <p className="text-sm leading-relaxed opacity-85">
              {article.description}
            </p>
          </div>

          <div className="relative z-10 flex flex-col gap-4">
            <ul className="flex flex-wrap gap-1.5" aria-label="Article tags">
              {article.tags.map((tag) => (
                <li
                  key={tag}
                  className="rounded-sm border border-background/20 bg-background/10 px-2 py-0.5 font-mono text-[0.6875rem] text-background"
                >
                  {tag}
                </li>
              ))}
            </ul>

            <div className="flex flex-wrap items-end justify-between gap-3 border-t border-background/20 pt-4">
              {isExternal ? (
                <div className="flex flex-col gap-1.5">
                  <span className="font-mono text-[0.625rem] uppercase tracking-[0.08em] opacity-75">
                    {platformLabel}
                  </span>
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    tabIndex={isFlipped ? 0 : -1}
                    className="inline-flex h-10 w-fit items-center gap-2 rounded-sm border border-accent bg-accent px-4 font-mono text-label uppercase text-accent-foreground shadow-hard-sm transition-[translate,opacity] duration-150 hover:-translate-y-0.5 hover:opacity-95"
                  >
                    <span>READ MORE</span>
                    <ArrowUpRight aria-hidden="true" className="size-4" />
                    <span className="sr-only">
                      — {article.title} ({platformLabel}, opens in a new tab)
                    </span>
                  </a>
                </div>
              ) : (
                <Link
                  href={href}
                  tabIndex={isFlipped ? 0 : -1}
                  className="inline-flex h-9 items-center gap-2 rounded-sm border border-accent bg-accent px-4 font-mono text-label uppercase text-accent-foreground transition-opacity hover:opacity-90"
                >
                  <span>READ MORE</span>
                  <ArrowUpRight aria-hidden="true" className="size-3.5" />
                </Link>
              )}

              <button
                type="button"
                tabIndex={isFlipped ? 0 : -1}
                onClick={() => setIsFlipped(false)}
                className="inline-flex items-center gap-1.5 font-mono text-label uppercase opacity-75 transition-opacity hover:opacity-100"
              >
                <RotateCw aria-hidden="true" className="size-3.5" />
                <span>Flip back</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
