import type {
  CapabilityGroup,
  ExperienceItem,
  Profile,
  Project,
} from "@/types/portfolio";

/**
 * Portfolio content store — migrated from Ebenezer Rao's deployed Mark 1
 * portfolio (https://ebenezerrao-dev.vercel.app/).
 */

export const profile: Profile = {
  name: "Ebenezer Rao",
  role: "Full-Stack Software Engineer · Est. 2022",
  headline: "Mobile & backend architectures that scale.",
  summary:
    "Code wahi jo impact kare. Full-Stack Software Engineer specializing in React Native ecosystems and high-performance FastAPI infrastructures.",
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
        "End-to-end multi-tenant schema and API architecture actively under development.",
        "[To be expanded with production metrics once public launch completes.]",
      ],
    },
    links: {
      repo: "https://github.com/EbenezerRao/KaryaSetu",
    },
  },
  {
    slug: "green-kart",
    title: "Green Kart",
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
        "Demonstrated full-stack ownership from UI components to database integration and hosting.",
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
        "Validated end-to-end UX from destination discovery to saved day-wise itineraries.",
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
      "Co-organized 5+ tech events",
      "Mentored 30+ student developers",
      "Google ecosystem advocacy",
    ],
    stack: ["Community Leadership", "Workshops", "Mentorship"],
  },
  {
    id: "wikiclub-tech",
    role: "Community & Operations Manager",
    organization: "WikiClub Tech",
    category: "Open Source",
    period: "2023 — Present",
    location: "Remote / Prayagraj",
    summary:
      "Leading community operations and strategy at WikiClub Tech. Managing developer onboarding, content pipelines, open-source contribution workflows, and coordination across multi-disciplinary teams.",
    highlights: [
      "Community growth strategy",
      "Open-source workflow design",
      "Cross-team operations lead",
    ],
    stack: ["Wikimedia", "Open Source", "Operations"],
  },
  {
    id: "fullstack-journey",
    role: "Full-Stack & Mobile Engineering",
    organization: "Independent Builds & Open Source",
    category: "Milestones",
    period: "2022 — Present",
    location: "Lucknow, IN",
    summary:
      "3+ years building and shipping 10+ web, mobile, and backend projects — progressing from MERN/Firebase deployments (Green Kart, TravelMate) to React Native + Expo clients backed by FastAPI and normalized PostgreSQL architectures (KaryaSetu).",
    highlights: [
      "Shipped 10+ full-stack and mobile projects",
      "Active in Wikimedia Phabricator & open-source developer ecosystems",
      "Focused on type-safe APIs, relational data modeling, and responsive UI craft",
    ],
    stack: ["React Native", "FastAPI", "PostgreSQL", "Next.js", "TypeScript"],
  },
];

export const capabilities: readonly CapabilityGroup[] = [
  {
    id: "mobile-frontend",
    title: "Mobile & Frontend Core",
    description:
      "Cross-platform mobile interfaces prototyped in Figma and engineered in React Native with Expo, alongside modern web interfaces in React, Next.js, and TypeScript.",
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
      "High-performance REST APIs with automatic OpenAPI docs, async endpoints, JWT authentication, and type-safe request validation via Pydantic.",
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
      "Normalized relational schemas, indexed queries, migration-driven development with Alembic, and production NoSQL/caching layers.",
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
