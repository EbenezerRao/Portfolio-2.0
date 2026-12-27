import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";

import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { BentoGrid, BentoLinkTile, BentoTile } from "@/components/ui/bento";
import { Button, ButtonLink } from "@/components/ui/button";
import { Heading, Label, Text } from "@/components/ui/typography";

/**
 * Internal design-system specimen used to review tokens and base components
 * during development. Excluded from search indexing. Remove or gate before
 * launch.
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

const headingSpecimens = ["display-xl", "display-lg", "display-md", "heading"] as const;

export default function DesignSystemPage() {
  return (
    <Container as="main" className="pb-24">
      <header className="flex flex-col gap-6 pt-12 sm:pt-16">
        <Label>Internal · Not indexed</Label>
        <Heading as="h1" size="display-lg">
          Design <em className="italic">system</em>
        </Heading>
        <Text size="lead" tone="muted" className="max-w-prose">
          Tokens and base components for Portfolio 2.0. Warm paper and ink, one
          signal colour, editorial serif display type, technical sans and mono,
          hard borders and offset shadows.
        </Text>
      </header>

      <Section id="colour" index="01" label="Tokens" title="Colour">
        <ul className="grid grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-7">
          {colorTokens.map((token) => (
            <li key={token.name} className="flex flex-col gap-2">
              <div className={`aspect-square border-2 border-line ${token.className}`} />
              <Label tone="default" className="normal-case">
                {token.name}
              </Label>
            </li>
          ))}
        </ul>
      </Section>

      <Section id="typography" index="02" label="Tokens" title="Typography">
        <ul className="flex flex-col divide-y divide-line-subtle">
          {headingSpecimens.map((size) => (
            <li
              key={size}
              className="grid gap-2 py-6 md:grid-cols-[10rem_1fr] md:items-baseline"
            >
              <Label>Heading · {size}</Label>
              <Heading as="p" size={size} className="truncate">
                Engineering, considered.
              </Heading>
            </li>
          ))}
          <li className="grid gap-2 py-6 md:grid-cols-[10rem_1fr] md:items-baseline">
            <Label>Text · lead</Label>
            <Text size="lead">Clear thinking, shipped carefully, maintained over time.</Text>
          </li>
          <li className="grid gap-2 py-6 md:grid-cols-[10rem_1fr] md:items-baseline">
            <Label>Text · base</Label>
            <Text className="max-w-prose">
              Body copy sits at a comfortable reading measure with generous line
              height, so longer case studies stay easy to follow.
            </Text>
          </li>
          <li className="grid gap-2 py-6 md:grid-cols-[10rem_1fr] md:items-baseline">
            <Label>Label</Label>
            <Label tone="default">2026 · Next.js · TypeScript</Label>
          </li>
        </ul>
      </Section>

      <Section id="actions" index="03" label="Components" title="Actions">
        <div className="flex flex-wrap items-center gap-4">
          <Button>Primary</Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="accent">Accent</Button>
          <Button size="sm" variant="secondary">
            Small
          </Button>
          <Button disabled>Disabled</Button>
          <ButtonLink href="/" variant="secondary">
            Internal link
          </ButtonLink>
          <ButtonLink href="https://github.com/EbenezerRao" external variant="secondary">
            External link
          </ButtonLink>
        </div>
      </Section>

      <Section
        id="bento"
        index="04"
        label="Components"
        title="Bento grid"
        description="Four tones, column and row spans, one elevated primary tile, and a whole-tile link. Collapses to a single column on mobile."
      >
        <BentoGrid>
          <BentoTile colSpan={2} rowSpan={2} elevated>
            <Label>Tile · surface · elevated · 2×2</Label>
            <Heading as="p" size="display-md">
              Primary tile
            </Heading>
          </BentoTile>
          <BentoTile tone="sunken">
            <Label>sunken</Label>
            <Heading as="p">Secondary</Heading>
          </BentoTile>
          <BentoTile tone="accent">
            <Label tone="current">accent</Label>
            <Heading as="p">Signal</Heading>
          </BentoTile>
          <BentoTile tone="inverse">
            <Label tone="current">inverse</Label>
            <Heading as="p">Contrast</Heading>
          </BentoTile>
          <BentoLinkTile href="#bento">
            <Label>Link tile · hover / focus</Label>
            <span className="flex items-center justify-between text-heading font-semibold">
              Pressable
              <ArrowUpRight
                aria-hidden="true"
                className="size-8 transition-transform duration-200 ease-out-expo group-hover:-translate-y-1 group-hover:translate-x-1"
              />
            </span>
          </BentoLinkTile>
          <BentoTile tone="sunken" colSpan={4}>
            <Label>Full width · colSpan 4</Label>
            <Text tone="muted" className="max-w-prose">
              Wide tiles suit summaries, timelines, or a featured case study.
            </Text>
          </BentoTile>
        </BentoGrid>
      </Section>
    </Container>
  );
}
