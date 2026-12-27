import type { HTMLAttributes } from "react";

import { cn } from "@/lib/cn";

/* ---- Heading -------------------------------------------------------------- */

const headingSizes = {
  "display-xl": "font-display text-display-xl",
  "display-lg": "font-display text-display-lg",
  "display-md": "font-display text-display-md",
  heading: "font-sans text-heading font-semibold",
} as const;

type HeadingProps = HTMLAttributes<HTMLElement> & {
  /** Document-outline level. Use `"p"` when rendering display-styled non-headings. */
  as?: "h1" | "h2" | "h3" | "h4" | "p";
  size?: keyof typeof headingSizes;
};

/**
 * Heading with semantic level decoupled from visual size, so the document
 * outline stays correct regardless of how large a title is rendered.
 */
export function Heading({
  as: Component = "h2",
  size = "heading",
  className,
  ...props
}: HeadingProps) {
  return <Component className={cn(headingSizes[size], className)} {...props} />;
}

/* ---- Text ----------------------------------------------------------------- */

const textSizes = {
  lead: "text-lead",
  base: "text-base",
  sm: "text-sm",
} as const;

const textTones = {
  default: "text-foreground",
  muted: "text-muted",
  current: "text-current",
} as const;

type TextProps = HTMLAttributes<HTMLElement> & {
  as?: "p" | "span" | "div";
  size?: keyof typeof textSizes;
  tone?: keyof typeof textTones;
};

/** Body copy. */
export function Text({
  as: Component = "p",
  size = "base",
  tone = "default",
  className,
  ...props
}: TextProps) {
  return (
    <Component
      className={cn(textSizes[size], textTones[tone], className)}
      {...props}
    />
  );
}

/* ---- Label ---------------------------------------------------------------- */

const labelTones = {
  muted: "text-muted",
  default: "text-foreground",
  accent: "text-accent",
  /** Inherit colour from the parent — use on accent / inverse tiles. */
  current: "text-current",
} as const;

type LabelProps = HTMLAttributes<HTMLElement> & {
  as?: "span" | "p" | "div";
  tone?: keyof typeof labelTones;
};

/** Monospace, uppercase metadata label ("spec sheet" detail). */
export function Label({
  as: Component = "span",
  tone = "muted",
  className,
  ...props
}: LabelProps) {
  return (
    <Component
      className={cn("font-mono text-label uppercase", labelTones[tone], className)}
      {...props}
    />
  );
}
