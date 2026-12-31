import type {
  CapabilityGroup,
  ExperienceItem,
  Profile,
  Project,
} from "@/types/portfolio";

/**
 * Portfolio content store — verified personal engineering data for Ebenezer Rao.
 */

export const profile: Profile = {
  name: "Ebenezer Rao",
  role: "Full-Stack Software Engineer · Est. 2022",
  headline: "Mobile & backend architectures that scale.",
  summary:
    "Product-focused software engineer building cross-platform React Native & Next.js interfaces, type-safe FastAPI backends, relational PostgreSQL data layers, and applied computer-vision prototypes.",
  location: "Lucknow, Uttar Pradesh · India · UTC+5:30",
  availability: {
    label: "Open to full-time roles & freelance projects",
    available: true,
  },
  email: "work.ebenezerrao@gmail.com",
  socials: [
    {
      label: "GitHub",
      href: "https://github.com/EbenezerRao",
      handle: "@EbenezerRao",
    },
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/ebenezer-rao-dev/",
      handle: "in/ebenezer-rao-dev",
    },
    {
      label: "Wikimedia Phabricator",
      href: "https://phabricator.wikimedia.org",
      handle: "Phabricator",
    },
  ],
};

export const projects: readonly Project[] = [
  {
    slug: "karyasetu",
    title: "KaryaSetu",
    category: "Mobile & Backend System",
    tagline: "The Task Bridge for Modern Teams",
    description:
      "A full-stack task management platform engineered for distributed teams. Real-time collaboration, org-level role management, and a React Native mobile app — all powered by a FastAPI backend and a normalized PostgreSQL schema.",
    year: "2026",
    status: "in-progress",
    featured: true,
    stack: ["React Native", "Expo", "FastAPI", "PostgreSQL", "JWT"],
    highlights: [
      "Normalized 3NF PostgreSQL schema (users, orgs, tasks, comments) with Alembic migrations and Row-Level Security.",
      "Async FastAPI REST backend with JWT authentication and org-level role management.",
      "Cross-platform React Native + Expo mobile app built for distributed team collaboration.",
    ],
    schemaPreview: `users (id, email, full_name, role, created_at)
  └── 1:N ──▶ tasks (id, user_id, title, status, priority, due_date)
                └── 1:N ──▶ comments (id, task_id, author_id, body)
orgs  (id, name, plan, member_cap, created_at) ── 1:N ──▶ memberships
// Normalized to 3NF · PostgreSQL · Alembic migrations · Row-Level Security`,
    caseStudy: {
      problem:
        "Distributed teams need fast task coordination across mobile and backend clients without sacrificing strict organization-level data isolation or schema integrity.",
      approach:
        "Started with a normalized 3NF relational model in PostgreSQL, then exposed async REST endpoints through FastAPI with Pydantic request/response validation and JWT-based org role checks, consumed by a React Native + Expo mobile app.",
      architecture:
        "Three-tier architecture: Expo / React Native mobile client → async FastAPI service layer (JWT auth + Pydantic contracts) → PostgreSQL with Alembic migrations and Row-Level Security.",
      myContribution:
        "Solo architecture and implementation across the PostgreSQL 3NF schema, Alembic migration pipeline, FastAPI REST endpoints with JWT authentication, and React Native + Expo mobile interface.",
      technologyChoices: [
        "React Native & Expo for cross-platform iOS/Android delivery from a single TypeScript codebase.",
        "FastAPI + Python for async I/O, strict Pydantic validation, and automatic OpenAPI documentation.",
        "PostgreSQL + Alembic for relational integrity, indexed queries, and reproducible migrations.",
      ],
      tradeoffs: [
        "Enforcing strict 3NF and Row-Level Security adds upfront schema and migration discipline, but prevents cross-tenant data leaks and ad-hoc query debt.",
        "Choosing Expo accelerates iteration and OTA updates while keeping native escape hatches available when needed.",
      ],
      results: [
        "Established a clean, migration-driven multi-tenant schema and typed API contract before expanding UI surface area.",
        "Active build — source code and schema architecture are publicly inspectable on GitHub.",
      ],
    },
    links: {
      repo: "https://github.com/EbenezerRao/KaryaSetu",
    },
  },
  {
    slug: "green-kart",
    title: "Green Kart",
    category: "Full-Stack E-Commerce",
    tagline: "Eco-First Full-Stack E-Commerce Store",
    description:
      "A fully deployed green e-commerce platform built with React.js and Node.js/Express.js. Features product listings, cart management, Firebase authentication, MongoDB data layer, and a live Vercel deployment — end-to-end from code to production.",
    year: "2025",
    status: "shipped",
    featured: true,
    stack: ["React.js", "Node.js", "Express.js", "MongoDB", "Firebase"],
    highlights: [
      "Product listings, cart management, and Firebase authentication.",
      "Express.js + MongoDB backend deployed end-to-end on Vercel.",
    ],
    caseStudy: {
      problem:
        "Build a complete, production-deployed eco-focused e-commerce storefront covering catalog browsing, authenticated user sessions, and persistent cart management.",
      approach:
        "Separated the React.js storefront UI from a RESTful Node.js / Express.js API backed by MongoDB, delegating identity and session management to Firebase Auth.",
      architecture:
        "React.js SPA frontend → Express.js REST API → MongoDB document store + Firebase Authentication, deployed live on Vercel.",
      myContribution:
        "Designed and built the storefront UI, cart state management, Express.js API routes, MongoDB persistence layer, Firebase Auth integration, and Vercel production deployment.",
      technologyChoices: [
        "React.js for responsive catalog filtering and interactive cart state.",
        "Node.js + Express.js + MongoDB for flexible product document storage and fast API iteration.",
        "Firebase Authentication for reliable user sign-in without rolling custom password storage.",
      ],
      tradeoffs: [
        "MongoDB enabled rapid schema iteration for product attributes, with application-level validation keeping cart payloads consistent.",
      ],
      results: [
        "Shipped and deployed end-to-end on Vercel (green-kart-xi.vercel.app).",
        "Validated complete full-stack ownership from UI components to database integration and hosting.",
      ],
    },
    links: {
      live: "https://green-kart-xi.vercel.app/",
      repo: "https://github.com/EbenezerRao/GreenKart",
    },
  },
  {
    slug: "travelmate",
    title: "TravelMate",
    category: "Full-Stack Web Application",
    tagline: "AI-Powered Travel Itinerary Planner",
    description:
      "A full-stack travel itinerary planner built with React.js, Node.js, and Express.js. Plan trips, organise day-wise schedules, and discover destinations — backed by MongoDB, Firebase auth, and deployed live on Vercel.",
    year: "2025",
    status: "shipped",
    featured: true,
    stack: ["React.js", "Node.js", "Express.js", "MongoDB", "Firebase"],
    highlights: [
      "Day-wise trip scheduling and destination discovery with Firebase authentication.",
      "Full-stack React.js, Express.js, and MongoDB architecture deployed live on Vercel.",
    ],
    caseStudy: {
      problem:
        "Planning multi-day trips across scattered notes and tabs makes it hard to organize day-wise itineraries and discover relevant destinations in one place.",
      approach:
        "Designed a full-stack itinerary planner with React.js on the frontend and Node.js / Express.js + MongoDB on the backend, paired with Firebase Authentication for personal trip persistence.",
      architecture:
        "React.js frontend → Express.js API layer → MongoDB persistence + Firebase Auth, deployed live on Vercel.",
      myContribution:
        "Implemented the React.js trip-planning workflow, day-wise itinerary state, Express.js backend endpoints, MongoDB schema, Firebase Authentication, and Vercel deployment.",
      technologyChoices: [
        "React.js for interactive day-by-day itinerary organization.",
        "Node.js + Express.js + MongoDB for storing nested multi-day trip schedules cleanly.",
        "Firebase Auth for lightweight, secure user accounts.",
      ],
      tradeoffs: [
        "Document-oriented trip records in MongoDB simplified storing variable-length day-wise schedules without complex join tables.",
      ],
      results: [
        "Shipped and deployed live on Vercel (travel-mate-six.vercel.app).",
        "Delivered an end-to-end trip planning workflow from destination discovery to saved day-wise schedules.",
      ],
    },
    links: {
      live: "https://travel-mate-six.vercel.app/",
      repo: "https://github.com/EbenezerRao/TravelMate",
    },
  },
];

export const experience: readonly ExperienceItem[] = [
  {
    id: "gdg-prayagraj",
    role: "Core Team Member",
    organization: "GDG Prayagraj",
    category: "Community",
    period: "2024 — Present",
    location: "Prayagraj, IN",
    summary:
      "Core team member at Google Developer Group Prayagraj. Organizing developer events, workshops, and study jams — bridging the gap between students and industry-grade engineering practices.",
    highlights: [
      "Co-organized 5+ developer events and technical workshops",
      "Mentored 30+ student developers on practical engineering habits",
      "Google developer ecosystem advocacy and event operations",
    ],
    stack: ["Community Leadership", "Workshops", "Mentorship"],
    links: [
      {
        label: "Read Delhi Cloud & AI reflection on Medium",
        href: "https://medium.com/@ebenezerrao3/from-cloud-to-community-two-days-of-learning-ai-and-meaningful-connections-in-delhi-97d2ebf0219f",
      },
    ],
  },
  {
    id: "wikiclub-tech",
    role: "Community & Operations Manager",
    organization: "WikiClub Tech",
    category: "Open Source",
    period: "2023 — Present",
    location: "Remote / Prayagraj",
    summary:
      "Leading community operations and strategy at WikiClub Tech within the Wikimedia technical ecosystem. Managing developer onboarding, Road to Wiki cohorts, open-source contribution workflows, and cross-team coordination.",
    highlights: [
      "Community growth strategy and Road to Wiki cohort coordination",
      "Open-source contribution workflow design and contributor onboarding",
      "Published Wikimedia community reporting on Diff",
    ],
    stack: ["Wikimedia", "Road to Wiki", "Open Source", "Operations"],
    links: [
      {
        label: "Read Road to Wiki report on Diff",
        href: "https://diff.wikimedia.org/2026/11/07/early-arrivals-and-new-connections-road-to-wiki-in-gurugram/",
      },
      {
        label: "Wikimedia Phabricator",
        href: "https://phabricator.wikimedia.org",
      },
    ],
  },
  {
    id: "fullstack-journey",
    role: "Full-Stack & Mobile Engineering",
    organization: "Independent Builds & Open Source",
    category: "Milestones",
    period: "2022 — Present",
    location: "Lucknow, IN",
    summary:
      "3+ years designing and shipping 10+ web, mobile, database, and applied ML projects — progressing from MERN/Firebase deployments (Green Kart, TravelMate) to React Native + Expo clients backed by FastAPI and normalized PostgreSQL architectures (KaryaSetu) and PyTorch computer vision (Fruit & Vegetable Scanner).",
    highlights: [
      "Shipped 10+ full-stack, mobile, SQL, and applied AI/ML projects",
      "Active in Wikimedia Phabricator and student developer communities",
      "Focused on type-safe APIs, relational data modeling, and responsive UI craft",
    ],
    stack: ["React Native", "FastAPI", "PostgreSQL", "Next.js", "PyTorch"],
    links: [
      {
        label: "Explore repositories on GitHub",
        href: "https://github.com/EbenezerRao",
      },
    ],
  },
];

export const capabilities: readonly CapabilityGroup[] = [
  {
    id: "mobile-frontend",
    title: "Mobile & Frontend Core",
    description:
      "Cross-platform mobile interfaces prototyped in Figma and engineered in React Native with Expo, alongside accessible Next.js and TypeScript web applications.",
    philosophy:
      "Treat UI state, accessibility, and typography as architecture — not an afterthought painted on at the end.",
    tradeoff:
      "Prefer Server Components and minimal client bundles over heavy client-side state unless real interactivity demands it.",
    exampleProject: {
      title: "KaryaSetu",
      href: "/projects/karyasetu",
    },
    items: [
      "React Native",
      "Expo",
      "TypeScript",
      "React.js",
      "Next.js",
      "React Navigation",
      "Redux Toolkit",
      "Figma",
    ],
  },
  {
    id: "backend-core",
    title: "Backend Core · FastAPI + Python",
    description:
      "High-performance REST APIs with automatic OpenAPI docs, async endpoints, JWT authentication, and strict request/response validation via Pydantic.",
    philosophy:
      "Validate at every boundary, fail explicitly with clear status codes, and keep business logic decoupled from transport.",
    tradeoff:
      "Enforce strict schema contracts upfront (Pydantic / TypeScript) so breaking changes are caught at compile or validation time.",
    exampleProject: {
      title: "KaryaSetu API",
      href: "/projects/karyasetu",
    },
    items: [
      "FastAPI",
      "Python",
      "Pydantic",
      "Node.js",
      "Express.js",
      "JWT Auth",
      "Docker",
    ],
  },
  {
    id: "data-layer",
    title: "Database Architecture",
    description:
      "Normalized relational schemas, indexed queries, migration-driven development with Alembic, and pragmatic NoSQL/caching layers.",
    philosophy:
      "Design the data model before writing endpoints — clean keys, constraints, and indexes outlive every frontend rewrite.",
    tradeoff:
      "Start normalized (3NF) for write integrity and introduce targeted indexes or caching only after measuring real query patterns.",
    exampleProject: {
      title: "DevMart SQL Database",
      href: "/#lab",
    },
    items: [
      "PostgreSQL",
      "MySQL",
      "SQLAlchemy",
      "Alembic",
      "Redis",
      "MongoDB",
    ],
  },
];
