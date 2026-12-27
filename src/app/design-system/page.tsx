import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";

/**
 * Internal design-system specimen used to review tokens during development.
 * Excluded from search indexing. Can be removed or gated before launch.
 */
export const metadata: Metadata = {
  title: "Design System",
  robots: { index: false, follow: false },
};

const colorTokens = [
  { name: "background", className: "bg-background" },
  { name: "foreground", className: "bg-foreground" },
  { name: "muted", className: "bg-muted" },
  { name: "surface", className: "bg-surface" },
  { name: "surface-sunken", className: "bg-surface-sunken" },
  { name: "line-subtle", className: "bg-line-subtle" },
  { name: "accent", className: "bg-accent" },
] as const;

const typeScale = [
  { name: "display-xl", className: "font-display text-display-xl" },
  { name: "display-lg", className: "font-display text-display-lg" },
  { name: "display-md", className: "font-display text-display-md" },
  { name: "heading", className: "font-sans text-heading font-semibold" },
  { name: "lead", className: "font-sans text-lead" },
  { name: "base", className: "font-sans text-base" },
  { name: "label", className: "font-mono text-label uppercase" },
] as const;

function SectionLabel({ index, children }: { index: string; children: string }) {
  return (
    <h2 className="flex items-baseline gap-3 border-b-2 border-line pb-3 font-mono text-label uppercase">
      <span className="text-accent">{index}</span>
      {children}
    </h2>
  );
}

export default function DesignSystemPage() {
  return (
    <main className="mx-auto flex max-w-page flex-col gap-20 px-6 py-12 sm:px-10 sm:py-16">
      <header className="flex flex-col gap-6">
        <p className="font-mono text-label uppercase text-muted">
          Internal · Not indexed
        </p>
        <h1 className="font-display text-display-lg">
          Design <em className="italic">system</em>
        </h1>
        <p className="max-w-prose text-lead text-muted">
          Foundation tokens for Portfolio 2.0: warm paper and ink, one signal
          colour, editorial serif display type, technical sans and mono, hard
          borders and offset shadows.
        </p>
      </header>

      <section className="flex flex-col gap-8">
        <SectionLabel index="01">Colour</SectionLabel>
        <ul className="grid grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-7">
          {colorTokens.map((token) => (
            <li key={token.name} className="flex flex-col gap-2">
              <div
                className={`aspect-square border-2 border-line ${token.className}`}
              />
              <span className="font-mono text-label">{token.name}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="flex flex-col gap-8">
        <SectionLabel index="02">Typography</SectionLabel>
        <ul className="flex flex-col divide-y divide-line-subtle">
          {typeScale.map((step) => (
            <li
              key={step.name}
              className="grid gap-2 py-6 md:grid-cols-[10rem_1fr] md:items-baseline"
            >
              <span className="font-mono text-label uppercase text-muted">
                {step.name}
              </span>
              <span className={`truncate ${step.className}`}>
                Engineering, considered.
              </span>
            </li>
          ))}
        </ul>
      </section>

      <section className="flex flex-col gap-8">
        <SectionLabel index="03">Surfaces &amp; bento grid</SectionLabel>
        <div className="grid auto-rows-[10rem] grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="flex flex-col justify-between border-2 border-line bg-surface p-5 shadow-hard sm:col-span-2 sm:row-span-2">
            <span className="font-mono text-label uppercase text-muted">
              Tile · surface · shadow-hard
            </span>
            <p className="font-display text-display-md">Primary tile</p>
          </div>
          <div className="flex flex-col justify-between border-2 border-line bg-surface-sunken p-5">
            <span className="font-mono text-label uppercase text-muted">
              surface-sunken
            </span>
            <p className="text-heading font-semibold">Secondary</p>
          </div>
          <div className="flex flex-col justify-between border-2 border-line bg-accent p-5 text-accent-foreground">
            <span className="font-mono text-label uppercase">accent</span>
            <p className="text-heading font-semibold">Signal</p>
          </div>
          <a
            href="#"
            className="group flex flex-col justify-between border-2 border-line bg-surface p-5 shadow-hard-sm transition-[translate,box-shadow] duration-200 ease-out-expo hover:translate-0.5 hover:shadow-none sm:col-span-2"
          >
            <span className="font-mono text-label uppercase text-muted">
              Interactive tile · hover / focus
            </span>
            <span className="flex items-center justify-between text-heading font-semibold">
              Pressable
              <ArrowUpRight
                aria-hidden="true"
                className="size-8 transition-transform duration-200 ease-out-expo group-hover:-translate-y-1 group-hover:translate-x-1"
              />
            </span>
          </a>
        </div>
      </section>
    </main>
  );
}
