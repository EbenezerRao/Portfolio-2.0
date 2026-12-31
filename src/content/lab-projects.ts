import type { LabProject, LabProjectCategory } from "@/types/editorial";

export const LAB_PROJECT_CATEGORIES: readonly ("All" | LabProjectCategory)[] = [
  "All",
  "AI / Machine Learning",
  "Web Applications",
  "Full-Stack Development",
  "Database Engineering",
];

/**
 * Verified Engineering Lab projects sourced directly from Ebenezer Rao's
 * GitHub repositories and READMEs.
 */
export const labProjects: readonly LabProject[] = [
  {
    id: "fruit-and-vegetable-scanner",
    slug: "fruit-and-vegetable-scanner",
    title: "Fruit & Vegetable Scanner",
    description:
      "An AI-powered visual freshness assessment application that evaluates whether supported fruits and vegetables appear fresh or rotten using a trained GoogLeNet deep-learning model with Grad-CAM explanations.",
    category: "AI / Applied Machine Learning",
    categories: ["AI / Machine Learning", "Web Applications"],
    technologies: [
      "Python",
      "PyTorch",
      "GoogLeNet",
      "Grad-CAM",
      "Streamlit",
      "SQLite",
      "Transfer Learning",
      "Computer Vision",
    ],
    githubUrl: "https://github.com/EbenezerRao/Fruit-and-Vegetable-Scanner",
    liveUrl:
      "https://fruit-and-vegetable-scanner-efshfpbgr5ieskzcu4pu5a.streamlit.app/",
    coverImage: "/images/lab/fvs-gradcam.png",
    coverAlt:
      "Fruit & Vegetable Scanner displaying a rotten prediction with Grad-CAM heatmap overlay",
    screenshots: [
      {
        src: "/images/lab/fvs-gradcam.png",
        alt: "Rotten prediction result with Grad-CAM visual explanation heatmap",
        caption: "Rotten classification with Grad-CAM visual explanation",
      },
      {
        src: "/images/lab/fvs-home.png",
        alt: "Fruit & Vegetable Scanner Streamlit home scanning interface",
        caption: "Streamlit scanning & upload interface",
      },
      {
        src: "/images/lab/fvs-fresh.png",
        alt: "Fresh produce prediction result with confidence score",
        caption: "Fresh classification output",
      },
      {
        src: "/images/lab/fvs-stats.png",
        alt: "Scan history and statistics dashboard",
        caption: "SQLite-backed statistics dashboard",
      },
    ],
    status: "Academic B.Tech Prototype",
    featured: true,
    overview:
      "A CPU-ready Python & PyTorch prototype that classifies visual freshness appearance across 15 supported produce types (30 fresh/rotten classes) with an 'uncertain' confidence fallback, Grad-CAM heatmaps, SQLite scan history, and downloadable PDF reports.",
    problem:
      "Standard image classifiers output a raw label without explaining which visual cues drove the decision or acknowledging low-confidence inputs.",
    solution:
      "Fine-tuned an ImageNet-pretrained GoogLeNet classifier on 30 fresh/rotten produce classes, added a confidence threshold for 'uncertain' outputs, integrated Grad-CAM heatmaps, and wrapped inference in a Streamlit app with SQLite history and PDF reporting.",
    architecture:
      "Streamlit UI (upload, camera, batch scan, dashboard) → PyTorch CPU inference pipeline (GoogLeNet v1 + Grad-CAM overlay) → SQLite local persistence & PDF report generator.",
    myContribution:
      "End-to-end model training & evaluation, Grad-CAM explainability integration, Streamlit web application, SQLite history/statistics dashboard, and real-world limitation documentation.",
    features: [
      "Visual freshness classification across 15 supported produce types (30 classes) with fresh, rotten, and uncertain outcomes.",
      "Grad-CAM visual explanations highlighting the regions driving each prediction.",
      "Image upload, live camera-based scanning, and batch scanning workflows.",
      "SQLite-backed scan history, user feedback capture, statistics dashboard, and PDF scan reports.",
    ],
    engineeringDetails: [
      "Current model: ImageNet-pretrained GoogLeNet (googlenet_v1) fine-tuned for 30-class visual freshness classification.",
      "Built on Python 3.12 + Streamlit for CPU inference with a 10 MB upload limit and SQLite persistence.",
      "Deployed publicly on Streamlit Community Cloud for live interactive testing.",
    ],
    results: [
      "GoogLeNet model metadata reports 90.52% validation accuracy and 85.58% validation macro-F1 (validation metrics, not independent test accuracy).",
      "Historical real-world evaluation on 29 labelled Wikimedia Commons web photos (from the earlier MobileNetV3-Small iteration) achieved 58.6% accuracy, highlighting dataset-to-real-world domain shift.",
    ],
    limitationsOrNotes: [
      "Assesses visual freshness appearance only — NOT a validated food safety detector, microbial contamination detector, shelf-life predictor, or specific plant disease diagnosis tool.",
      "Unsupported objects may still receive predictions; validation metrics are distinct from unconstrained real-world photography accuracy.",
    ],
  },
  {
    id: "dcs-it-site",
    slug: "dcs-it-site",
    title: "DCS IT — Department Website",
    description:
      "A full-stack departmental website presenting academic information, departmental activities, events, galleries, and institutional content through a responsive, animated web experience.",
    category: "Full-Stack Web Development",
    categories: ["Full-Stack Development", "Web Applications"],
    technologies: [
      "Next.js App Router",
      "React",
      "Tailwind CSS",
      "Express.js",
      "Node.js",
      "MongoDB",
      "Mongoose",
      "Firebase Auth",
      "Framer Motion",
      "REST APIs",
    ],
    githubUrl: "https://github.com/EbenezerRao/DCS_IT-Site",
    isPrivateRepo: true,
    coverImage: "/images/lab/dcs-it-placeholder.svg",
    coverAlt:
      "Branded architecture overview placeholder for DCS IT Department Website (private repository)",
    status: "Private Repository",
    featured: true,
    overview:
      "An institutional full-stack web platform combining a Next.js App Router frontend with an Express.js + MongoDB backend and Firebase Authentication to manage department pages, events, galleries, and inquiries.",
    problem:
      "Academic departments need a structured, responsive hub to publish departmental information, events, galleries, and contact channels without static manual edits.",
    solution:
      "Built a full-stack Next.js App Router frontend paired with Express.js REST APIs, MongoDB/Mongoose persistence, and Firebase Authentication (Google + email/password).",
    architecture:
      "Next.js App Router + React + Tailwind CSS + Framer Motion frontend → Node.js / Express.js REST APIs → MongoDB / Mongoose + Firebase Authentication.",
    features: [
      "Responsive departmental landing page with animated transitions and dropdown navigation.",
      "Light and dark theme support across institutional views.",
      "Google and email/password authentication via Firebase Auth.",
      "Dynamic backend-powered sections for department information, events, gallery, testimonials, and contact form.",
    ],
    engineeringDetails: [
      "Frontend built with Next.js App Router, React, Tailwind CSS, and Framer Motion.",
      "Backend REST APIs built with Node.js, Express.js, MongoDB, and Mongoose.",
      "Source repository is private; public portfolio displays README-documented capabilities only without exposing private code or configuration.",
    ],
  },
  {
    id: "meteopress",
    slug: "meteopress",
    title: "MeteoPress — Weather & News",
    description:
      "A responsive React web application combining real-time global weather updates with a live news feed in a single light/dark-mode interface.",
    category: "Web Application",
    categories: ["Web Applications"],
    technologies: [
      "React.js",
      "Tailwind CSS",
      "OpenWeather API",
      "News API",
      "React Hooks",
      "Dark Mode",
    ],
    githubUrl: "https://github.com/EbenezerRao/MeteoPress-",
    coverImage: "/images/lab/meteopress-dark.png",
    coverAlt: "MeteoPress Weather and News application in dark mode",
    screenshots: [
      {
        src: "/images/lab/meteopress-dark.png",
        alt: "MeteoPress dark mode interface showing weather and news feed",
        caption: "Dark Mode — real-time weather & news dashboard",
      },
      {
        src: "/images/lab/meteopress-light.png",
        alt: "MeteoPress light mode interface showing weather and news feed",
        caption: "Light Mode — clean responsive layout",
      },
    ],
    featured: true,
    overview:
      "A dual-feed utility app built with React and Tailwind CSS that surfaces real-time city weather forecasts alongside breaking news headlines, managed with React Hooks (useState, useEffect) and a light/dark theme toggle.",
    problem:
      "Checking local weather forecasts and current news usually requires switching between separate ad-heavy apps.",
    solution:
      "Combined OpenWeather API and News API into a single lightweight React + Tailwind interface with instant light/dark mode switching.",
    architecture:
      "Vite + React.js SPA with Tailwind CSS consuming OpenWeather API and News API via environment-configured keys.",
    features: [
      "Real-time city weather lookup powered by OpenWeather API.",
      "Integrated live news feed powered by News API.",
      "Seamless light mode and dark mode toggle.",
      "Responsive layout tailored for desktop and mobile browsers.",
    ],
    engineeringDetails: [
      "Built with Vite + React.js and Tailwind CSS.",
      "Asynchronous API state and theme preferences managed cleanly with useState and useEffect hooks.",
      "Environment-variable-driven API key configuration (VITE_WEATHER_API_KEY, VITE_NEWS_API_KEY).",
    ],
  },
  {
    id: "devmart-sql-db",
    slug: "devmart-sql-db",
    title: "DevMart — E-Commerce Database",
    description:
      "A relational PostgreSQL database engineered for a fictional tech-merchandise business, showcasing relational modeling, window functions, CTEs, and index-based query optimization.",
    category: "Database Engineering / SQL",
    categories: ["Database Engineering"],
    technologies: [
      "PostgreSQL",
      "SQL",
      "Window Functions",
      "CTEs",
      "Indexing",
      "INNER / LEFT JOIN",
      "GROUP BY / HAVING",
      "CASE",
    ],
    githubUrl: "https://github.com/EbenezerRao/devmart-sql-db",
    coverImage: "/images/lab/devmart-schema.svg",
    coverAlt:
      "DevMart PostgreSQL relational schema diagram showing customers, orders, and order_items tables",
    featured: true,
    overview:
      "A pure SQL and database engineering project (not a deployed web storefront) modeling customers, orders, and order_items in PostgreSQL and demonstrating analytical reporting and index tuning.",
    problem:
      "Analytical e-commerce reporting — ranking items per order, detecting orphaned records, and segmenting customers — quickly degrades without normalized schemas and targeted indexes.",
    solution:
      "Designed a 3-table relational PostgreSQL schema (`customers`, `orders`, `order_items`) paired with a curated analytical SQL query suite and B-tree indexing (`idx_product_name`).",
    features: [
      "Normalized relational schema linking customers, orders, and order_items via primary and foreign keys.",
      "INNER JOIN and LEFT JOIN queries for order reporting and orphaned-record detection.",
      "GROUP BY, HAVING, and CASE logic for dynamic shipping priority flags and customer segmentation.",
      "Window functions (RANK() OVER PARTITION BY) and CTEs for moving averages and high-value customer analysis.",
      "Index creation (idx_product_name) to eliminate sequential scans on product lookups.",
    ],
    engineeringDetails: [
      "Schema defined in schema.sql with seeded realistic tech-merchandise order records.",
      "Analytical query suite in queries.sql covering joins, aggregations, CTEs, subqueries, and window functions.",
      "Direct GitHub links allow inspecting schema.sql and queries.sql directly.",
    ],
    codePreview: {
      label: "schema.sql (excerpt)",
      code: `CREATE TABLE customers (customer_id INT PRIMARY KEY, customer_name VARCHAR(50), country VARCHAR(50), join_date DATE);
CREATE TABLE orders    (order_id INT PRIMARY KEY, customer_id INT REFERENCES customers(customer_id), order_date DATE, status VARCHAR(20));
CREATE TABLE order_items (item_id INT PRIMARY KEY, order_id INT REFERENCES orders(order_id), product_name VARCHAR(50), price DECIMAL(10,2));
CREATE INDEX idx_product_name ON order_items(product_name);`,
    },
  },
  {
    id: "greenkart",
    slug: "greenkart",
    title: "GreenKart",
    description:
      "A full-stack eco-friendly e-commerce platform built with Next.js App Router, Express.js, and MongoDB, supporting category browsing, cart management, and checkout submission.",
    category: "Full-Stack E-Commerce",
    categories: ["Full-Stack Development", "Web Applications"],
    technologies: [
      "Next.js App Router",
      "React",
      "Tailwind CSS",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Mongoose",
      "Framer Motion",
      "Context API",
      "Firebase",
    ],
    githubUrl: "https://github.com/EbenezerRao/GreenKart",
    liveUrl: "https://green-kart-xi.vercel.app/",
    coverImage: "/images/lab/greenkart-hero.png",
    coverAlt: "GreenKart eco-friendly full-stack e-commerce storefront visual",
    screenshots: [
      {
        src: "/images/lab/greenkart-hero.png",
        alt: "GreenKart storefront hero artwork from repository",
        caption: "GreenKart — eco-friendly product storefront visual",
      },
    ],
    status: "Shipped",
    featured: true,
    overview:
      "A full-stack eco-friendly e-commerce application built with Next.js App Router, Tailwind CSS, Context API state management, Express.js REST endpoints, and MongoDB Atlas persistence — deployed live on Vercel.",
    problem:
      "Build an end-to-end e-commerce storefront with dynamic category routing, persistent cart state, and backend order submission rather than a static frontend mockup.",
    solution:
      "Implemented a Next.js App Router storefront with React Context cart state (`store/`) connected to a dedicated Express.js + Mongoose backend (`backend/`) and Firebase auth integration.",
    architecture:
      "Next.js App Router + React + Context API + Framer Motion frontend → Node.js / Express.js REST API with CORS → MongoDB Atlas (via Mongoose) + Firebase.",
    myContribution:
      "Built the full-stack application end-to-end: category catalog & dynamic routes, Context API cart state, checkout submission flow, Express.js + MongoDB backend routes, and live Vercel deployment.",
    features: [
      "Browse eco-friendly products across categories (Home & Kitchen, Personal Care, Eco Decor, Green Office, Laundry Essentials).",
      "Add to Cart, Remove from Cart, and interactive View Cart state via React Context API.",
      "Checkout form with order submission backed by Express.js & MongoDB API routes.",
      "Dynamic Next.js App Router navigation with Framer Motion transitions and responsive Tailwind CSS styling.",
    ],
    engineeringDetails: [
      "Separated frontend (`app/`, `store/`, `data/`, `firebase/`) from the Express.js + Mongoose backend (`backend/`).",
      "Environment-configured MongoDB Atlas connection (`MONGODB_URI`) and CORS-enabled REST endpoints.",
      "Verified live deployment accessible at green-kart-xi.vercel.app.",
    ],
    challenges: [
      "Keeping client cart state responsive across dynamic category routes while wiring asynchronous order submission to the Express + MongoDB backend.",
    ],
    results: [
      "Deployed live on Vercel (green-kart-xi.vercel.app) with full source code publicly inspectable on GitHub.",
    ],
  },
  {
    id: "travelmate",
    slug: "travelmate",
    title: "TravelMate",
    description:
      "A full-stack travel itinerary planner built with Next.js App Router, Tailwind CSS, and Firebase (Auth, Firestore, Storage) for creating, searching, and saving custom trip schedules.",
    category: "Full-Stack Web Application",
    categories: ["Full-Stack Development", "Web Applications"],
    technologies: [
      "Next.js App Router",
      "React",
      "Tailwind CSS",
      "Firebase Auth",
      "Firestore",
      "Firebase Storage",
      "Framer Motion",
    ],
    githubUrl: "https://github.com/EbenezerRao/TravelMate",
    liveUrl: "https://travel-mate-six.vercel.app/",
    coverImage: "/images/lab/travelmate-preview.svg",
    coverAlt:
      "TravelMate architecture overview placeholder — Next.js App Router and Firebase (Auth, Firestore, Storage)",
    status: "Shipped",
    featured: true,
    overview:
      "A personal travel itinerary planner built with Next.js App Router, Tailwind CSS, Framer Motion, and Firebase — letting authenticated users create, search, favorite, and store custom trip plans with travel dates, activities, and images.",
    problem:
      "Trip planning across scattered documents and links makes it difficult to organize activities, travel dates, and destination photos in a single searchable itinerary.",
    solution:
      "Engineered a Next.js App Router app backed by Firebase Authentication, Cloud Firestore for structured itineraries, and Firebase Storage for trip imagery, deployed live on Vercel.",
    architecture:
      "Next.js App Router + Tailwind CSS + Framer Motion UI → Firebase Authentication (user accounts) → Cloud Firestore (itineraries, favorites, search) + Firebase Storage (trip images).",
    myContribution:
      "Designed and implemented the itinerary creation workflow, destination/activity search, favorites management, Firebase Auth/Firestore/Storage integration, and live Vercel deployment.",
    features: [
      "User authentication powered by Firebase Auth.",
      "Create detailed itineraries with title, destination, trip type (Adventure, Leisure, Work), activities, travel dates, and uploaded images via Firebase Storage.",
      "Search saved itineraries by destination or activity and bookmark favorites.",
      "Responsive Tailwind CSS interface enhanced with Framer Motion transitions.",
    ],
    engineeringDetails: [
      "Serverless Firebase backend architecture combining Firebase Auth, Cloud Firestore, and Firebase Storage.",
      "Modular Next.js App Router structure (`app/`, `components/`, `lib/`).",
      "Verified live deployment accessible at travel-mate-six.vercel.app.",
    ],
    challenges: [
      "Coordinating Firebase Storage image uploads with Firestore itinerary documents while keeping client search and favorite toggles snappy.",
    ],
    results: [
      "Deployed live on Vercel (travel-mate-six.vercel.app) with source publicly inspectable on GitHub.",
    ],
  },
];
