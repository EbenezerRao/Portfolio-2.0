import { Fraunces, Geist, Geist_Mono } from "next/font/google";

/**
 * Typography system (self-hosted at build time by next/font — no runtime
 * requests to Google).
 *
 * - Geist (sans):      UI and body copy. Neutral, technical, highly legible.
 * - Fraunces (serif):  Editorial display headlines. Variable optical size.
 * - Geist Mono (mono): Metadata labels, code, and brutalist "spec" details.
 *
 * The CSS variables below are mapped to Tailwind's `font-sans`,
 * `font-display`, and `font-mono` utilities in `src/app/globals.css`.
 */
export const fontSans = Geist({
  subsets: ["latin"],
  variable: "--font-geist-sans",
  display: "swap",
});

export const fontDisplay = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  axes: ["opsz"],
  style: ["normal", "italic"],
  display: "swap",
});

export const fontMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
  display: "swap",
});

/** Class string that registers all font CSS variables on the root element. */
export const fontVariables = [
  fontSans.variable,
  fontDisplay.variable,
  fontMono.variable,
].join(" ");
