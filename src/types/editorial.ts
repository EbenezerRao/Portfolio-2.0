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
  status: "Experiment" | "Prototype" | "Exploring" | "Completed" | "Active Build";
  summary: string;
  /** Why this technical area was explored. */
  whyExplored?: string;
  /** Key takeaway or lesson from building/testing it. */
  learned?: string;
  /** Optional repository or in-app demonstration link. */
  link?: {
    label: string;
    href: string;
    external?: boolean;
  };
  tags: readonly string[];
  isSample?: boolean;
}

export type LabProjectCategory =
  | "AI / Machine Learning"
  | "Web Applications"
  | "Full-Stack Development"
  | "Database Engineering";

export interface LabProjectScreenshot {
  src: string;
  alt: string;
  caption: string;
}

export interface LabProject {
  id: string;
  slug: string;
  title: string;
  description: string;
  /** Primary display category label. */
  category: string;
  /** Filterable categories (a project may belong to more than one). */
  categories: readonly LabProjectCategory[];
  /** Prioritized technologies shown on the card (full list in detail view). */
  technologies: readonly string[];
  githubUrl: string;
  /** Only set when a verified deployed live URL exists. */
  liveUrl?: string;
  isPrivateRepo?: boolean;
  coverImage: string;
  coverAlt: string;
  screenshots?: readonly LabProjectScreenshot[];
  status?: string;
  featured?: boolean;
  overview: string;
  problem?: string;
  solution?: string;
  architecture?: string;
  myContribution?: string;
  features: readonly string[];
  engineeringDetails: readonly string[];
  challenges?: readonly string[];
  results?: readonly string[];
  /** Only populated when explicitly documented in repository evidence. */
  limitationsOrNotes?: readonly string[];
  /** Optional authentic SQL/code excerpt directly from the repository. */
  codePreview?: {
    label: string;
    code: string;
  };
}
