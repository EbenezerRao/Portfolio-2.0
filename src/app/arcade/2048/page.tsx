import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

import { Container } from "@/components/layout/container";
import { Heading, Label, Text } from "@/components/ui/typography";
import { Game2048 } from "@/features/arcade/game-2048/game-2048";

export const metadata: Metadata = {
  title: "2048 — Portfolio Arcade",
  description:
    "Play 2048 directly inside Portfolio 2.0 with smooth animations, local high score, endless mode, keyboard and mobile swipe controls.",
};

export default function Game2048Page() {
  return (
    <Container as="main" className="flex flex-col gap-8 py-10 sm:py-14">
      <Link
        href="/arcade"
        className="inline-flex w-fit items-center gap-2 font-mono text-label uppercase text-muted transition-colors hover:text-foreground"
      >
        <ArrowLeft aria-hidden="true" className="size-3.5" />
        Back to Arcade
      </Link>

      <header className="flex flex-col gap-2">
        <Label tone="accent">Arcade · Puzzle</Label>
        <Heading as="h1" size="display-lg">
          2048
        </Heading>
        <Text size="lead" tone="muted" className="max-w-prose">
          Slide the tiles, merge matching numbers, and work your way up to the
          2048 tile.
        </Text>
      </header>

      <Game2048 />
    </Container>
  );
}
