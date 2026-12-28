import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

import { Container } from "@/components/layout/container";
import { Heading, Label, Text } from "@/components/ui/typography";
import { ArcadeHub } from "@/features/arcade/arcade-hub";

export const metadata: Metadata = {
  title: "Arcade — Take a Break. Play Something.",
  description:
    "Play Bug Blitz, Snake, and 2048 directly inside Portfolio 2.0 — no external redirects, local high scores, keyboard and mobile controls.",
};

export default function ArcadePage() {
  return (
    <Container as="main" className="flex flex-col gap-10 py-10 sm:py-14">
      <Link
        href="/"
        className="inline-flex w-fit items-center gap-2 font-mono text-label uppercase text-muted transition-colors hover:text-foreground"
      >
        <ArrowLeft aria-hidden="true" className="size-3.5" />
        Back to portfolio
      </Link>

      <header className="flex flex-col gap-3 border-b border-line-subtle pb-8">
        <Label tone="accent">Portfolio 2.0 · Arcade</Label>
        <Heading as="h1" size="display-lg">
          Take a Break. <em className="italic text-accent">Play</em> Something.
        </Heading>
        <Text size="lead" tone="muted" className="max-w-prose">
          A little fun between all the building, debugging and experimenting.
        </Text>
      </header>

      <ArcadeHub />
    </Container>
  );
}
