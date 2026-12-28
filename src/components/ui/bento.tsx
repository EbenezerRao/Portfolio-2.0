import Link from "next/link";
import type { ComponentProps, HTMLAttributes } from "react";

import { cn } from "@/lib/cn";

/* ---- Grid ------------------------------------------------------------------ */

/**
 * Responsive bento grid: 1 column on mobile, 2 from `sm`, 4 from `lg`.
 * Rows have a 10rem minimum and grow with content (no clipped text).
 */
export function BentoGrid({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        "grid auto-rows-[minmax(10rem,auto)] grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4",
        className,
      )}
      {...props}
    />
  );
}

/* ---- Tile styles ----------------------------------------------------------- */

// Spans are full static class strings so Tailwind can detect them.
// On mobile every tile is a single full-width column.
const colSpans = {
  1: "",
  2: "sm:col-span-2",
  3: "sm:col-span-2 lg:col-span-3",
  4: "sm:col-span-2 lg:col-span-4",
} as const;

const rowSpans = {
  1: "",
  2: "sm:row-span-2",
} as const;

const tones = {
  surface: "border-line-subtle bg-surface text-foreground",
  sunken: "border-line-subtle bg-surface-sunken text-foreground",
  accent: "border-line bg-accent text-accent-foreground",
  inverse: "border-line bg-foreground text-background",
} as const;

export type BentoTone = keyof typeof tones;

type TileStyleOptions = {
  tone?: BentoTone;
  colSpan?: keyof typeof colSpans;
  rowSpan?: keyof typeof rowSpans;
};

function tileStyles({ tone = "surface", colSpan = 1, rowSpan = 1 }: TileStyleOptions) {
  return cn(
    "flex flex-col justify-between gap-6 rounded-md border p-5 sm:p-6",
    tones[tone],
    colSpans[colSpan],
    rowSpans[rowSpan],
  );
}

/* ---- Static tile ----------------------------------------------------------- */

type BentoTileProps = HTMLAttributes<HTMLDivElement> &
  TileStyleOptions & {
    /** Adds the large hard shadow. Use for one primary tile per grid. */
    elevated?: boolean;
  };

export function BentoTile({
  tone,
  colSpan,
  rowSpan,
  elevated = false,
  className,
  ...props
}: BentoTileProps) {
  return (
    <div
      className={cn(
        tileStyles({ tone, colSpan, rowSpan }),
        elevated && "border-[1.5px] border-line shadow-hard",
        className,
      )}
      {...props}
    />
  );
}

/* ---- Link tile ------------------------------------------------------------- */

type BentoLinkTileProps = ComponentProps<typeof Link> &
  TileStyleOptions & {
    external?: boolean;
  };

/**
 * Whole-tile link with the pressable interaction. Children can use
 * `group-hover:` for secondary motion (e.g. an arrow nudge).
 * Keep content inside to non-interactive elements (no nested links/buttons).
 */
export function BentoLinkTile({
  tone,
  colSpan,
  rowSpan,
  external = false,
  className,
  children,
  ...props
}: BentoLinkTileProps) {
  return (
    <Link
      className={cn(
        tileStyles({ tone, colSpan, rowSpan }),
        "group border-[1.5px] border-line shadow-hard-sm transition-[translate,box-shadow,border-color] duration-200 ease-out-expo",
        "hover:-translate-y-0.5 hover:shadow-hard active:translate-0.5 active:shadow-none",
        className,
      )}
      {...(external && { target: "_blank", rel: "noopener noreferrer" })}
      {...props}
    >
      {children}
      {external && <span className="sr-only">(opens in a new tab)</span>}
    </Link>
  );
}
