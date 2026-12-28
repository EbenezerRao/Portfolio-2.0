import type { LabItem } from "@/types/editorial";

/**
 * Engineering Lab items — grounded in Ebenezer Rao's active stack and projects,
 * with future explorations explicitly marked so nothing is overstated.
 */
export const labItems: readonly LabItem[] = [
  {
    id: "lab-karyasetu-rls",
    category: "experiments",
    title: "Multi-Tenant Row-Level Security in PostgreSQL",
    status: "Active build",
    summary:
      "Enforcing organization-level isolation directly at the database layer alongside Alembic migrations and async FastAPI dependencies for KaryaSetu.",
    tags: ["PostgreSQL", "Alembic", "FastAPI", "RLS"],
  },
  {
    id: "lab-bug-blitz",
    category: "experiments",
    title: "Bug Blitz — Deterministic Game Reducer in React 19",
    status: "Shipped",
    summary:
      "Pure reducer-driven 45s debugging sprint with hydration-safe localStorage persistence via useSyncExternalStore and escalating difficulty tiers.",
    tags: ["Next.js 16", "React 19", "TypeScript", "Motion"],
  },
  {
    id: "lab-rn-architecture",
    category: "stack",
    title: "React Native + Expo Production Workflow",
    status: "Daily driver",
    summary:
      "Figma-to-Expo component architecture with React Navigation, Redux Toolkit, and strict TypeScript contracts shared with backend schemas.",
    tags: ["React Native", "Expo", "TypeScript", "Figma"],
  },
  {
    id: "lab-fastapi-services",
    category: "stack",
    title: "Typed Python Services with FastAPI & Pydantic",
    status: "Daily driver",
    summary:
      "Async REST endpoints, automated OpenAPI specs, JWT auth middleware, and containerized local environments with Docker.",
    tags: ["Python", "FastAPI", "Pydantic", "Docker"],
  },
  {
    id: "lab-caching-observability",
    category: "learning",
    title: "Redis Caching Patterns & Query Profiling",
    status: "Exploring",
    summary:
      "Benchmarking PostgreSQL query plans and Redis cache invalidation strategies for read-heavy collaborative dashboards.",
    tags: ["Redis", "PostgreSQL", "Performance"],
    isSample: true,
  },
  {
    id: "lab-ci-deployments",
    category: "learning",
    title: "Automated CI/CD & Edge Caching",
    status: "Exploring",
    summary:
      "Refining GitHub Actions verification pipelines, Next.js Cache Components, and reproducible Dockerized backend builds.",
    tags: ["GitHub Actions", "Next.js", "Docker", "Vercel"],
    isSample: true,
  },
];
