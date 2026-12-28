/**
 * Editorial, Case Study, and Engineering Lab domain types.
 */

export type ArticleCategory =
  | "Software Engineering"
  | "AI & Technology"
  | "Community & Open Source"
  | "Personal Experiences"
  | "Tutorials & Learning";

export interface ArticleSection {
  id: string;
  heading: string;
  paragraphs: readonly string[];
  codeSnippet?: {
    language: string;
    code: string;
  };
}

export interface Article {
  slug: string;
  title: string;
  description: string;
  category: ArticleCategory;
  publishedAt: string;
  readingTime: string;
  coverImage: string;
  coverAlt: string;
  tags: readonly string[];
  featured?: boolean;
  /**
   * When true, the UI displays a subtle "Sample draft" label so visitors and
   * the owner know this entry is a template awaiting the author's real post.
   */
  isSample?: boolean;
  /**
   * If set, "Read Article" opens the external publication directly instead of
   * rendering an internal `/writing/[slug]` page.
   */
  externalUrl?: string;
  externalSource?: string;
  /** Full sections for internally hosted articles. */
  sections?: readonly ArticleSection[];
}

export type LabCategory = "stack" | "experiments" | "learning";

export interface LabItem {
  id: string;
  category: LabCategory;
  title: string;
  status: string;
  summary: string;
  tags: readonly string[];
  isSample?: boolean;
}
