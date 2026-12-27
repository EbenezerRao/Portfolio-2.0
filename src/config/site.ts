/**
 * Site-wide configuration used for metadata, SEO, and shared copy.
 */
export const siteConfig = {
  name: "Ebenezer Rao",
  role: "Full-Stack Software Engineer",
  description:
    "Full-Stack Software Engineer specializing in React Native ecosystems and high-performance FastAPI infrastructures. Building mobile and backend architectures that scale.",
  /**
   * Canonical origin. Set NEXT_PUBLIC_SITE_URL in the deployment environment
   * (e.g. Vercel). Falls back to localhost for development.
   */
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  locale: "en_US",
} as const;

export type SiteConfig = typeof siteConfig;
