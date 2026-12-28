import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

import { Container } from "@/components/layout/container";
import { Heading, Label, Text } from "@/components/ui/typography";
import { SnakeGame } from "@/features/arcade/snake/snake-game";

export const metadata: Metadata = {
  title: "Snake — Portfolio Arcade",
  description:
    "Play classic Snake directly inside Portfolio 2.0 with escalating speed, local high score, keyboard and mobile swipe controls.",
};

export default function SnakePage() {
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
        <Label tone="accent">Arcade · Classic</Label>
        <Heading as="h1" size="display-lg">
          Snake
        </Heading>
        <Text size="lead" tone="muted" className="max-w-prose">
          Eat the signal pellets, avoid the walls and your own tail, and stay
          sharp as the speed ramps up.
        </Text>
      </header>

      <SnakeGame />
    </Container>
  );
}
