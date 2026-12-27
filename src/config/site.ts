/**
 * Site-wide configuration used for metadata, SEO, and shared copy.
 *
 * Values marked `PLACEHOLDER` must be confirmed by the product owner before
 * launch. Do not add claims (titles, metrics, employers) that are unverified.
 */
export const siteConfig = {
  name: "Ebenezer Rao",
  /** PLACEHOLDER — confirm preferred professional title. */
  role: "Software Engineer",
  /** PLACEHOLDER — final positioning statement to be written with the owner. */
  description:
    "Personal portfolio of Ebenezer Rao — software engineering work, projects, and writing.",
  /**
   * Canonical origin. Set NEXT_PUBLIC_SITE_URL in the deployment environment
   * (e.g. Vercel). Falls back to localhost for development.
   */
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  locale: "en_US",
} as const;

export type SiteConfig = typeof siteConfig;
