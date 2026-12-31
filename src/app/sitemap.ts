import type { MetadataRoute } from "next";

import { siteConfig } from "@/config/site";
import { projects } from "@/content/portfolio";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteConfig.url.replace(/\/$/, "");

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${base}/`, changeFrequency: "monthly", priority: 1.0 },
    { url: `${base}/writing`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/arcade`, changeFrequency: "monthly", priority: 0.6 },
    { url: `${base}/play`, changeFrequency: "monthly", priority: 0.5 },
    { url: `${base}/arcade/snake`, changeFrequency: "monthly", priority: 0.5 },
    { url: `${base}/arcade/2048`, changeFrequency: "monthly", priority: 0.5 },
  ];

  const projectRoutes: MetadataRoute.Sitemap = projects.map((project) => ({
    url: `${base}/projects/${project.slug}`,
    changeFrequency: "monthly",
    priority: 0.9,
  }));

  return [...staticRoutes, ...projectRoutes];
}
