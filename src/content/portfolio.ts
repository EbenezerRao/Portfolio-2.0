import type {
  CapabilityGroup,
  ExperienceItem,
  Profile,
  Project,
} from "@/types/portfolio";

/**
 * Portfolio content store.
 *
 * IMPORTANT: Entries marked `[PLACEHOLDER]` exist only to exercise the typed
 * schema and layout architecture. Replace them with verified personal details
 * before publishing. Do not treat placeholder strings as factual claims.
 */

export const profile: Profile = {
  name: "Ebenezer Rao",
  role: "Software Engineer", // [PLACEHOLDER] confirm exact title
  headline: "[PLACEHOLDER] Building reliable, well-crafted software systems.",
  summary:
    "[PLACEHOLDER] Short positioning statement describing what you build, the engineering problems you care about, and how you work.",
  location: "[PLACEHOLDER] Location · Timezone",
  availability: {
    label: "[PLACEHOLDER] Open to opportunities",
    available: true,
  },
  // email: "you@domain.com", // [PLACEHOLDER] uncomment & confirm before publishing
  socials: [
    {
      label: "GitHub",
      href: "https://github.com/EbenezerRao",
      handle: "@EbenezerRao",
    },
    // [PLACEHOLDER] Add LinkedIn, X, or other verified profiles here.
  ],
};

export const projects: readonly Project[] = [
  {
    slug: "placeholder-featured-project",
    title: "[PLACEHOLDER] Featured Project",
    tagline: "[PLACEHOLDER] One-line summary of the problem solved and what it does.",
    description:
      "[PLACEHOLDER] Detailed overview of the architecture, trade-offs, and technical implementation.",
    year: "2026",
    status: "in-progress",
    featured: true,
    stack: ["Next.js", "TypeScript", "Tailwind CSS"],
    highlights: [
      "[PLACEHOLDER] Key architectural decision or technical challenge solved.",
      "[PLACEHOLDER] Reliability, performance, or developer-experience outcome.",
    ],
    links: {
      repo: "https://github.com/EbenezerRao/Portfolio-2.0",
    },
  },
];

export const experience: readonly ExperienceItem[] = [
  {
    id: "placeholder-role-1",
    role: "[PLACEHOLDER] Software Engineer",
    organization: "[PLACEHOLDER] Organization Name",
    period: "[PLACEHOLDER] YYYY — Present",
    summary:
      "[PLACEHOLDER] Concise summary of team context, product scope, and ownership.",
    highlights: [
      "[PLACEHOLDER] Primary engineering contribution or system designed.",
    ],
    stack: ["TypeScript", "React", "Python"],
  },
];

export const capabilities: readonly CapabilityGroup[] = [
  {
    id: "frontend",
    title: "Frontend & UI Architecture",
    description:
      "[PLACEHOLDER] Component systems, accessibility, performance, and type-safe web applications.",
    items: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
  },
  {
    id: "backend",
    title: "Backend & Data Systems",
    description:
      "[PLACEHOLDER] API design, data modeling, validation, and maintainable service architecture.",
    items: ["Python", "FastAPI", "PostgreSQL", "SQLAlchemy"],
  },
  {
    id: "engineering",
    title: "Delivery & Engineering Practices",
    description:
      "[PLACEHOLDER] Version control, automated checks, deployment workflows, and maintainability.",
    items: ["Git & GitHub", "GitHub Actions", "Docker", "Vercel"],
  },
];
