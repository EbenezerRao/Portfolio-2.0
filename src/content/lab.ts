import type { LabItem } from "@/types/editorial";

/**
 * Technical Explorations — distinct from Systems & Products.
 * Each item explains what was explored, why, and what was learned.
 */
export const labItems: readonly LabItem[] = [
  {
    id: "lab-karyasetu-rls",
    category: "experiments",
    title: "Multi-Tenant Row-Level Security in PostgreSQL",
    status: "Active Build",
    summary:
      "Enforcing organization-level isolation directly at the PostgreSQL layer alongside Alembic migrations and async FastAPI dependencies.",
    whyExplored:
      "Application-level `WHERE org_id = ?` checks are easy to miss on a new endpoint.",
    learned:
      "Database-enforced policies paired with typed FastAPI session dependencies turn tenant isolation into a default invariant.",
    link: {
      label: "KaryaSetu Repo",
      href: "https://github.com/EbenezerRao/KaryaSetu",
      external: true,
    },
    tags: ["PostgreSQL", "Alembic", "FastAPI", "RLS"],
  },
  {
    id: "lab-bug-blitz",
    category: "experiments",
    title: "Bug Blitz — Deterministic Game Reducer in React 19",
    status: "Completed",
    summary:
      "Pure reducer-driven 45-second debugging sprint with hydration-safe localStorage persistence via useSyncExternalStore and escalating difficulty tiers.",
    whyExplored:
      "Demonstrate clean state-machine design and zero-hydration-mismatch persistence without external state libraries.",
    learned:
      "Injecting `random` and keeping game state in a pure reducer makes complex timer/combo mechanics trivially testable.",
    link: {
      label: "Play Bug Blitz",
      href: "/play",
    },
    tags: ["Next.js 16", "React 19", "TypeScript", "Motion"],
  },
  {
    id: "lab-rn-architecture",
    category: "stack",
    title: "React Native + Expo Component Architecture",
    status: "Active Build",
    summary:
      "Figma-to-Expo mobile workflow using React Navigation, Redux Toolkit, and strict TypeScript contracts shared with backend API schemas.",
    whyExplored:
      "Eliminate visual drift and duplicated type definitions between mobile screens and FastAPI responses.",
    learned:
      "Centralized design tokens and typed API wrappers cut cross-platform regressions significantly.",
    tags: ["React Native", "Expo", "TypeScript", "Figma"],
  },
  {
    id: "lab-sql-indexing",
    category: "stack",
    title: "PostgreSQL Indexing & Window Function Patterns",
    status: "Completed",
    summary:
      "Comparing sequential scans vs. targeted B-tree indexes, CTEs, and `RANK() OVER (PARTITION BY ...)` reporting queries.",
    whyExplored:
      "Practice diagnosing slow analytical queries directly in SQL rather than pulling large tables into application memory.",
    learned:
      "Well-placed indexes and window functions push ranking and aggregation cleanly into the database engine.",
    link: {
      label: "DevMart SQL Repo",
      href: "https://github.com/EbenezerRao/devmart-sql-db",
      external: true,
    },
    tags: ["PostgreSQL", "SQL", "Indexing", "CTEs"],
  },
  {
    id: "lab-caching-observability",
    category: "learning",
    title: "Redis Caching Patterns & Query Profiling",
    status: "Exploring",
    summary:
      "Studying PostgreSQL `EXPLAIN ANALYZE` query plans alongside Redis cache-aside and invalidation patterns for read-heavy dashboards.",
    whyExplored:
      "Understand when caching genuinely helps versus when indexing or query rewrites solve the root bottleneck.",
    learned:
      "Always measure with `EXPLAIN ANALYZE` first; premature caching introduces invalidation bugs without fixing bad queries.",
    tags: ["Redis", "PostgreSQL", "Performance"],
  },
  {
    id: "lab-ci-deployments",
    category: "learning",
    title: "Automated CI/CD & Next.js Cache Components",
    status: "Exploring",
    summary:
      "Refining GitHub Actions verification pipelines (lint, typecheck, build) and static-first prerendering under Next.js 16 Cache Components.",
    whyExplored:
      "Catch type, lint, and prerender regressions automatically on every push before deployment.",
    learned:
      "Keeping client interactivity isolated in leaf components preserves static prerendering across the entire site.",
    tags: ["GitHub Actions", "Next.js", "Docker", "Vercel"],
  },
];
