"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { ArrowRight } from "lucide-react";

import { Section } from "@/components/layout/section";
import { ButtonLink } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";
import { ARTICLE_CATEGORIES, articles } from "@/content/articles";
import { ArticleFlipCard } from "@/features/writing/article-flip-card";
import { cn } from "@/lib/cn";
import type { ArticleCategory } from "@/types/editorial";

type WritingSectionProps = {
  /** Show the "View all articles" link (true on homepage, false on /writing). */
  showAllLink?: boolean;
};

export function WritingSection({ showAllLink = true }: WritingSectionProps) {
  const [activeCategory, setActiveCategory] = useState<"All" | ArticleCategory>(
    "All",
  );
  const prefersReducedMotion = useReducedMotion();

  const visible =
    activeCategory === "All"
      ? articles
      : articles.filter((a) => a.category === activeCategory);

  const categoriesWithArticles = ARTICLE_CATEGORIES.filter(
    (cat) => cat === "All" || articles.some((a) => a.category === cat),
  );

  return (
    <Section
      id="writing"
      index="02"
      label="Writing & Insights"
      title="Beyond the Code — Thoughts, Ideas & Stories"
      description="Notes on backend architecture, mobile craft, open-source communities, and pragmatic engineering. Hover or tap any card to flip for a quick brief."
    >
      <Reveal>
        <div className="flex flex-col gap-6">
          {/* Category filters */}
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div
              role="toolbar"
              aria-label="Filter articles by category"
              className="flex flex-wrap gap-2"
            >
              {categoriesWithArticles.map((cat) => {
                const isSelected = activeCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => setActiveCategory(cat)}
                    className={cn(
                      "relative rounded-sm border px-3 py-1.5 font-mono text-label uppercase transition-colors",
                      isSelected
                        ? "border-line text-background"
                        : "border-line-subtle bg-surface text-muted hover:border-line hover:text-foreground",
                    )}
                  >
                    {isSelected && (
                      <motion.span
                        layoutId="writing-category-pill"
                        transition={
                          prefersReducedMotion
                            ? { duration: 0 }
                            : { type: "spring", stiffness: 420, damping: 32 }
                        }
                        className="absolute inset-0 rounded-[2px] bg-foreground"
                      />
                    )}
                    <span className="relative z-10">{cat}</span>
                  </button>
                );
              })}
            </div>

            {showAllLink && (
              <ButtonLink href="/writing" variant="secondary" size="sm">
                View all articles
                <ArrowRight aria-hidden="true" className="size-3.5" />
              </ButtonLink>
            )}
          </div>

          {/* Editorial flip-card grid */}
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-12">
            {visible.map((article, idx) => {
              const isLead = activeCategory === "All" && idx === 0;
              return (
                <div
                  key={article.slug}
                  className={cn(
                    isLead ? "md:col-span-2 lg:col-span-7" : "lg:col-span-5",
                    !isLead && idx >= 2 && "lg:col-span-6",
                  )}
                >
                  <ArticleFlipCard article={article} featured={isLead} />
                </div>
              );
            })}
          </div>
        </div>
      </Reveal>
    </Section>
  );
}
