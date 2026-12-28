import type { Article, ArticleCategory } from "@/types/editorial";

export const ARTICLE_CATEGORIES: readonly ("All" | ArticleCategory)[] = [
  "All",
  "Software Engineering",
  "AI & Technology",
  "Community & Open Source",
  "Personal Experiences",
  "Tutorials & Learning",
];

/**
 * Writing & Insights content store.
 *
 * IMPORTANT: Entries with `isSample: true` are clearly labeled temporary sample
 * articles built to exercise the editorial flip-cards, category filters, and
 * article detail experience. Replace them with your real published articles
 * (or set `externalUrl` to link directly to Medium, Hashnode, Dev.to, etc.).
 */
export const articles: readonly Article[] = [
  {
    slug: "designing-3nf-postgres-schemas-with-fastapi",
    title: "Designing 3NF PostgreSQL Schemas That Hold Up Under FastAPI",
    description:
      "A practical walkthrough of normalizing multi-tenant task data, wiring Alembic migrations, and enforcing Row-Level Security without sacrificing query speed.",
    category: "Software Engineering",
    publishedAt: "Draft · 2026",
    readingTime: "6 min read",
    coverImage: "/images/writing/fastapi-architecture.svg",
    coverAlt: "Editorial architectural diagram of FastAPI and PostgreSQL data flow",
    tags: ["FastAPI", "PostgreSQL", "Alembic", "System Design"],
    featured: true,
    isSample: true,
    sections: [
      {
        id: "why-schema-first",
        heading: "Why schema design comes before endpoints",
        paragraphs: [
          "[Sample draft — replace with your own write-up] Most backend rewrites don't happen because a framework was too slow; they happen because early shortcuts in the data model leak into every API route and mobile screen.",
          "When designing multi-tenant systems like KaryaSetu, starting with clear entity boundaries (users, organizations, tasks, comments) makes authorization, indexing, and pagination predictable from day one.",
        ],
      },
      {
        id: "migrations-and-rls",
        heading: "Migration-driven workflows with Alembic",
        paragraphs: [
          "Treating every schema change as a versioned Alembic migration removes guesswork between local development, staging, and production databases.",
          "Pairing explicit foreign keys with composite indexes on `(org_id, status, due_date)` keeps common list queries fast even as datasets grow.",
        ],
        codeSnippet: {
          language: "sql",
          code: `CREATE INDEX idx_tasks_org_status_due
  ON tasks (org_id, status, due_date DESC);`,
        },
      },
      {
        id: "lessons-learned",
        heading: "Key trade-offs & takeaways",
        paragraphs: [
          "Strict normalization protects write integrity; selective denormalization should only be introduced after measuring real query plans with `EXPLAIN ANALYZE`.",
        ],
      },
    ],
  },
  {
    slug: "lessons-from-leading-student-developer-communities",
    title: "What Organizing Developer Communities Taught Me About Engineering",
    description:
      "Reflections on onboarding new contributors, running workshops, and bridging the gap between campus learning and production engineering habits.",
    category: "Community & Open Source",
    publishedAt: "Draft · 2026",
    readingTime: "5 min read",
    coverImage: "/images/writing/community-oss.svg",
    coverAlt: "Geometric network illustration representing open-source developer communities",
    tags: ["GDG Prayagraj", "WikiClub Tech", "Open Source", "Leadership"],
    isSample: true,
    sections: [
      {
        id: "onboarding-matters",
        heading: "Good documentation is a force multiplier",
        paragraphs: [
          "[Sample draft — replace with your own story] Mentoring student developers and coordinating open-source workflows quickly shows where projects lose contributors: unclear setup docs and ambiguous first issues.",
        ],
      },
      {
        id: "shipping-together",
        heading: "Turning workshops into lasting habits",
        paragraphs: [
          "Hands-on debugging sessions, real Git pull requests, and code reviews consistently create more confidence than slide decks alone.",
        ],
      },
    ],
  },
  {
    slug: "react-native-expo-60fps-patterns",
    title: "From Figma Prototype to 60fps React Native Interfaces",
    description:
      "Structuring navigation, gesture handling, and state updates in React Native & Expo so cross-platform mobile apps feel genuinely native.",
    category: "Tutorials & Learning",
    publishedAt: "Draft · 2026",
    readingTime: "7 min read",
    coverImage: "/images/writing/react-native-craft.svg",
    coverAlt: "Mobile interface wireframe illustration on warm paper and ink palette",
    tags: ["React Native", "Expo", "TypeScript", "UI/UX"],
    isSample: true,
    sections: [
      {
        id: "design-tokens-mobile",
        heading: "Translating Figma systems into typed tokens",
        paragraphs: [
          "[Sample draft — replace with your own tutorial] Sharing a small, strict set of spacing, typography, and color tokens between Figma and TypeScript prevents visual drift across iOS and Android screens.",
        ],
      },
      {
        id: "avoiding-jank",
        heading: "Keeping renders off the JS thread",
        paragraphs: [
          "Memoizing list row components, avoiding inline anonymous objects in hot FlatLists, and pushing animations onto the native driver are the highest-leverage mobile performance wins.",
        ],
      },
    ],
  },
  {
    slug: "pragmatic-ai-assisted-engineering",
    title: "Using AI Tools Without Losing Engineering Rigor",
    description:
      "How to pair AI coding workflows with strict TypeScript types, verification loops, and architectural ownership so quality rises instead of drifting.",
    category: "AI & Technology",
    publishedAt: "Draft · 2026",
    readingTime: "4 min read",
    coverImage: "/images/writing/ai-workflows.svg",
    coverAlt: "Editorial terminal illustration representing AI-assisted engineering workflows",
    tags: ["AI Workflows", "TypeScript", "Engineering Quality"],
    isSample: true,
    sections: [
      {
        id: "treat-output-as-pr",
        heading: "Review generated code like a peer PR",
        paragraphs: [
          "[Sample draft — replace with your own perspective] Speed only compounds when every change is verified against strict types, linters, and real runtime behavior.",
        ],
      },
      {
        id: "keep-architecture-human",
        heading: "Own the boundaries and trade-offs",
        paragraphs: [
          "Clear domain types, small focused modules, and incremental milestones keep complex applications understandable months after they ship.",
        ],
      },
    ],
  },
];

export function getArticleBySlug(slug: string): Article | undefined {
  return articles.find((a) => a.slug === slug);
}
