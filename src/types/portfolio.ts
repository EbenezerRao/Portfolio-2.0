/**
 * Core domain types for Portfolio 2.0.
 *
 * Keeping content strictly typed lets us validate structure at build time
 * without introducing a CMS or backend before one is needed.
 */

export interface SocialLink {
  label: string;
  href: string;
  /** Short handle shown in mono metadata, e.g. "@EbenezerRao". */
  handle: string;
}

export interface NavItem {
  label: string;
  href: string;
}

export interface Profile {
  name: string;
  /** Short professional title (e.g. "Full-Stack Software Engineer"). */
  role: string;
  /** One-sentence editorial headline for the hero. */
  headline: string;
  /** Concise positioning summary (2–3 sentences). */
  summary: string;
  /** City / timezone label, e.g. "Bengaluru, IN · IST (UTC+5:30)". */
  location: string;
  /** Current availability status shown in the header/hero. */
  availability: {
    label: string;
    available: boolean;
  };
  /** Public contact email — left empty until confirmed by the owner. */
  email?: string;
  socials: readonly SocialLink[];
}

export type ProjectStatus = "shipped" | "in-progress" | "archived";

export interface ProjectLink {
  label: string;
  href: string;
}

export interface ProjectCaseStudy {
  problem: string;
  approach: string;
  architecture: string;
  /** What Ebenezer personally designed, implemented, or maintained. */
  myContribution: string;
  technologyChoices: readonly string[];
  tradeoffs: readonly string[];
  results: readonly string[];
}

export interface Project {
  /** URL-safe identifier used for `/projects/[slug]`. */
  slug: string;
  title: string;
  /** Domain label shown in overview & case study header. */
  category?: string;
  /** One-line problem/outcome summary. */
  tagline: string;
  /** Longer architectural description for the detail view. */
  description: string;
  year: string;
  status: ProjectStatus;
  /** True for projects highlighted in the homepage bento grid. */
  featured: boolean;
  /** Key technologies used. */
  stack: readonly string[];
  /** Concrete engineering highlights (no fabricated metrics). */
  highlights: readonly string[];
  /** Optional ASCII architecture / ERD snippet shown in the expandable view. */
  schemaPreview?: string;
  /** Structured engineering case study rendered at `/projects/[slug]`. */
  caseStudy?: ProjectCaseStudy;
  links?: {
    live?: string;
    repo?: string;
  };
}

export type JourneyCategory = "Community" | "Open Source" | "Milestones";

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  category: JourneyCategory;
  /** Human-readable range, e.g. "2024 — Present". */
  period: string;
  location?: string;
  summary: string;
  /** Key responsibilities or engineering outcomes. */
  highlights: readonly string[];
  stack: readonly string[];
  /** Verified supporting links (publications, repositories, profiles). */
  links?: readonly { label: string; href: string }[];
}

export interface CapabilityGroup {
  id: string;
  /** Short category title, e.g. "Frontend & UI Systems". */
  title: string;
  /** One-sentence framing of how this capability is applied. */
  description: string;
  /** Core engineering principle guiding this layer. */
  philosophy?: string;
  /** Key architectural trade-off navigated in practice. */
  tradeoff?: string;
  /** Real project demonstrating this capability. */
  exampleProject?: {
    title: string;
    href: string;
  };
  items: readonly string[];
}
