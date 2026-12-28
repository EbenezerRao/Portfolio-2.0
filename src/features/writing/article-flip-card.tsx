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

/**
 * Interactive 3D editorial flip card.
 *
 * Interaction model:
 * - Desktop: hover previews the back side; clicking the flip button pins/unpins.
 * - Mobile: tap the card or the flip button to flip between front & back.
 * - Keyboard: dedicated flip buttons on both faces + direct "Read Article" link
 *   without nesting links inside buttons.
 * - Reduced motion: disables 3D rotation and switches faces cleanly via opacity.
 */
export function ArticleFlipCard({
  article,
  featured = false,
}: ArticleFlipCardProps) {
  const [pinned, setPinned] = useState(false);
  const [hovered, setHovered] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  const isFlipped = pinned || hovered;
  const isExternal = Boolean(article.externalUrl);
  const href = article.externalUrl ?? `/writing/${article.slug}`;

  return (
    <article
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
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
          {/* Cover image */}
          <div
            onClick={() => setPinned(true)}
            className="relative aspect-[16/10] w-full cursor-pointer overflow-hidden border-b border-line-subtle bg-surface-sunken"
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
              className="object-cover transition-transform duration-500 ease-out-expo group-hover:scale-[1.03]"
            />
            <div className="absolute left-3 top-3 flex flex-wrap items-center gap-2">
              <span className="rounded-sm border border-line bg-background/95 px-2.5 py-1 font-mono text-[0.6875rem] uppercase tracking-[0.06em] text-foreground">
                {article.category}
              </span>
              {article.isSample && (
                <span className="rounded-sm bg-accent px-2 py-1 font-mono text-[0.625rem] uppercase tracking-[0.06em] text-accent-foreground">
                  Sample draft
                </span>
              )}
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
                aria-pressed={pinned}
                tabIndex={isFlipped ? -1 : 0}
                onClick={() => setPinned(true)}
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
                  <span>Read</span>
                  <ArrowUpRight aria-hidden="true" className="size-3.5" />
                  <span className="sr-only">
                    {article.title} (opens in a new tab)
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
          <div className="flex flex-col gap-3">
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

          <div className="flex flex-col gap-4">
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

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-background/20 pt-4">
              {isExternal ? (
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  tabIndex={isFlipped ? 0 : -1}
                  className="inline-flex h-9 items-center gap-2 rounded-sm border border-accent bg-accent px-4 font-mono text-label uppercase text-accent-foreground transition-opacity hover:opacity-90"
                >
                  <span>Read Article</span>
                  <ArrowUpRight aria-hidden="true" className="size-3.5" />
                  <span className="sr-only">
                    {article.title} (opens in a new tab)
                  </span>
                </a>
              ) : (
                <Link
                  href={href}
                  tabIndex={isFlipped ? 0 : -1}
                  className="inline-flex h-9 items-center gap-2 rounded-sm border border-accent bg-accent px-4 font-mono text-label uppercase text-accent-foreground transition-opacity hover:opacity-90"
                >
                  <span>Read Article</span>
                  <BookOpen aria-hidden="true" className="size-3.5" />
                </Link>
              )}

              <button
                type="button"
                tabIndex={isFlipped ? 0 : -1}
                onClick={() => {
                  setPinned(false);
                  setHovered(false);
                }}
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
