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
      "A CPU-ready Python & PyTorch prototype that classifies visual freshness appearance across 15 supported produce types (30 fresh/rotten classes) with an 'uncertain' threshold fallback, Grad-CAM heatmaps, SQLite scan history, and downloadable PDF reports.",
    features: [
      "Visual freshness classification across 15 supported produce types (30 classes) with fresh, rotten, and uncertain outcomes.",
      "Grad-CAM visual explanations highlighting the regions driving each prediction.",
      "Image upload, live camera-based scanning, and batch scanning workflows.",
      "SQLite-backed scan history, user feedback capture, statistics dashboard, and PDF scan reports.",
    ],
    engineeringDetails: [
      "Current model: ImageNet-pretrained GoogLeNet (googlenet_v1) fine-tuned for 30-class visual freshness classification.",
      "Model metadata documents 90.52% validation accuracy and 85.58% validation macro-F1 (validation metrics, not independent test accuracy).",
      "Built on Python 3.12 + Streamlit for local CPU inference with a 10 MB upload limit and SQLite persistence.",
    ],
    limitationsOrNotes: [
      "Assesses visual freshness appearance only — NOT a validated food safety detector, microbial contamination detector, shelf-life predictor, or plant disease diagnosis tool.",
      "Historical real-world evaluation on 29 labelled Wikimedia Commons web photos (from the earlier MobileNetV3-Small iteration) achieved 58.6% accuracy, illustrating domain shift between curated datasets and unconstrained real-world photos.",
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
];
