import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { ArrowLeft, ArrowRight, Clock } from "lucide-react";

import { Container } from "@/components/layout/container";
import { Heading, Label, Text } from "@/components/ui/typography";
import { articles, getArticleBySlug } from "@/content/articles";
import { ShareArticleButton } from "@/features/writing/share-article-button";

export function generateStaticParams() {
  return articles.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) return { title: "Article not found" };
  return {
    title: article.title,
    description: article.description,
  };
}

export default async function ArticleDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) notFound();
  if (article.externalUrl) redirect(article.externalUrl);

  const sections = article.sections ?? [];
  const showToc = sections.length >= 2;
  const related = articles
    .filter((a) => a.slug !== article.slug)
    .slice(0, 2);

  return (
    <Container as="main" className="py-10 sm:py-14">
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <Link
          href="/writing"
          className="inline-flex items-center gap-2 font-mono text-label uppercase text-muted transition-colors hover:text-foreground"
        >
          <ArrowLeft aria-hidden="true" className="size-3.5" />
          Back to writing
        </Link>
        <ShareArticleButton title={article.title} />
      </div>

      <article className="flex flex-col gap-10">
        {/* Header */}
        <header className="flex flex-col gap-5 border-b border-line-subtle pb-8">
          <div className="flex flex-wrap items-center gap-3">
            <span className="rounded-sm border border-line-subtle bg-surface px-2.5 py-1 font-mono text-label uppercase text-foreground">
              {article.category}
            </span>
            {article.isSample && (
              <span className="rounded-sm bg-accent px-2.5 py-1 font-mono text-label uppercase text-accent-foreground">
                Sample draft
              </span>
            )}
            <span className="font-mono text-label uppercase text-muted">
              {article.publishedAt}
            </span>
            <span aria-hidden="true" className="text-muted">·</span>
            <span className="inline-flex items-center gap-1 font-mono text-label uppercase text-muted">
              <Clock aria-hidden="true" className="size-3.5" />
              {article.readingTime}
            </span>
          </div>

          <Heading as="h1" size="display-lg" className="max-w-4xl">
            {article.title}
          </Heading>

          <Text size="lead" tone="muted" className="max-w-prose">
            {article.description}
          </Text>

          <ul className="flex flex-wrap gap-2" aria-label="Article tags">
            {article.tags.map((tag) => (
              <li
                key={tag}
                className="rounded-sm border border-line-subtle bg-surface-sunken px-2.5 py-1 font-mono text-label text-foreground"
              >
                {tag}
              </li>
            ))}
          </ul>
        </header>

        {/* Cover */}
        <div className="relative aspect-[16/8] w-full overflow-hidden rounded-md border-[1.5px] border-line bg-surface-sunken shadow-hard-sm">
          <Image
            src={article.coverImage}
            alt={article.coverAlt}
            fill
            priority
            sizes="(max-width: 1440px) 100vw, 1360px"
            className="object-cover"
          />
        </div>

        {/* Body + Sticky Table of Contents */}
        <div className="grid gap-12 lg:grid-cols-12">
          {showToc && (
            <aside
              aria-label="Table of contents"
              className="lg:col-span-4 lg:order-2"
            >
              <div className="sticky top-28 flex flex-col gap-3 rounded-md border border-line-subtle bg-surface p-5">
                <Label tone="accent">On this page</Label>
                <ol className="flex flex-col gap-2.5">
                  {sections.map((section, idx) => (
                    <li key={section.id}>
                      <a
                        href={`#${section.id}`}
                        className="flex items-baseline gap-2.5 text-sm text-muted transition-colors hover:text-foreground"
                      >
                        <span className="font-mono text-xs text-accent">
                          0{idx + 1}
                        </span>
                        <span>{section.heading}</span>
                      </a>
                    </li>
                  ))}
                </ol>
              </div>
            </aside>
          )}

          <div
            className={
              showToc
                ? "flex flex-col gap-10 lg:col-span-8 lg:order-1"
                : "mx-auto flex max-w-prose flex-col gap-10 lg:col-span-12"
            }
          >
            {sections.map((section) => (
              <section
                key={section.id}
                id={section.id}
                className="flex scroll-mt-28 flex-col gap-4"
              >
                <Heading as="h2" size="heading">
                  {section.heading}
                </Heading>
                {section.paragraphs.map((p, i) => (
                  <Text key={i} className="leading-relaxed text-foreground/90">
                    {p}
                  </Text>
                ))}
                {section.codeSnippet && (
                  <div className="overflow-hidden rounded-md border border-line-subtle bg-surface-sunken">
                    <div className="border-b border-line-subtle px-4 py-2 font-mono text-label uppercase text-muted">
                      {section.codeSnippet.language}
                    </div>
                    <pre className="overflow-x-auto p-4 font-mono text-xs leading-relaxed text-foreground">
                      <code>{section.codeSnippet.code}</code>
                    </pre>
                  </div>
                )}
              </section>
            ))}
          </div>
        </div>
      </article>

      {/* Related articles */}
      {related.length > 0 && (
        <section
          aria-labelledby="related-articles-title"
          className="mt-16 border-t border-line-subtle pt-12"
        >
          <div className="mb-6 flex items-center justify-between gap-4">
            <Heading id="related-articles-title" as="h2" size="heading">
              Continue reading
            </Heading>
            <Link
              href="/writing"
              className="inline-flex items-center gap-1.5 font-mono text-label uppercase text-muted transition-colors hover:text-accent"
            >
              All articles
              <ArrowRight aria-hidden="true" className="size-3.5" />
            </Link>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            {related.map((item) => (
              <Link
                key={item.slug}
                href={item.externalUrl ?? `/writing/${item.slug}`}
                target={item.externalUrl ? "_blank" : undefined}
                rel={item.externalUrl ? "noopener noreferrer" : undefined}
                className="group flex flex-col justify-between gap-3 rounded-md border border-line-subtle bg-surface p-5 transition-[border-color,box-shadow,translate] duration-200 hover:-translate-y-0.5 hover:border-line hover:shadow-hard-sm"
              >
                <div className="flex flex-col gap-2">
                  <Label tone="accent">{item.category}</Label>
                  <h3 className="font-display text-xl text-foreground transition-colors group-hover:text-accent">
                    {item.title}
                  </h3>
                  <Text size="sm" tone="muted">
                    {item.description}
                  </Text>
                </div>
                <span className="font-mono text-label uppercase text-muted">
                  {item.readingTime}
                </span>
              </Link>
            ))}
          </div>
        </section>
      )}
    </Container>
  );
}
