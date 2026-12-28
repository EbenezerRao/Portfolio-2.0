"use client";

import { ArrowRight, Gamepad2, Trophy } from "lucide-react";

import { ButtonLink } from "@/components/ui/button";
import { Heading, Label, Text } from "@/components/ui/typography";
import { useHighScore } from "@/features/arcade/bug-blitz/use-high-score";

/**
 * Prominent homepage entry point for the Portfolio Arcade (`/arcade`),
 * highlighting Bug Blitz, Snake, and 2048.
 */
export function ArcadeBanner() {
  const { highScore } = useHighScore();

  return (
    <section aria-labelledby="arcade-cta-title" className="py-10 sm:py-14">
      <div className="grid gap-8 overflow-hidden rounded-md border-[1.5px] border-line bg-foreground p-6 text-background shadow-hard md:grid-cols-12 md:items-center sm:p-10">
        <div className="flex flex-col gap-4 md:col-span-7">
          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-1.5 rounded-sm bg-accent px-2.5 py-1 font-mono text-label uppercase text-accent-foreground">
              <Gamepad2 aria-hidden="true" className="size-3.5" />
              Portfolio Arcade
            </span>
            <span className="font-mono text-label uppercase opacity-75">
              Bug Blitz · Snake · 2048
            </span>
          </div>

          <Heading id="arcade-cta-title" as="h2" size="display-md">
            Take a Break. Play Something.
          </Heading>

          <Text tone="current" className="max-w-prose opacity-80">
            A little fun between all the building, debugging and experimenting —
            play <strong>Bug Blitz</strong>, classic <strong>Snake</strong>, or{" "}
            <strong>2048</strong> directly inside this site with local high
            scores.
          </Text>
        </div>

        <div className="flex flex-col items-start gap-4 md:col-span-5 md:items-end">
          <div className="flex items-center gap-3 rounded-sm border border-background/20 bg-background/10 px-4 py-3">
            <Trophy aria-hidden="true" className="size-5 text-accent" />
            <div className="flex flex-col">
              <Label tone="current" className="opacity-70">
                Bug Blitz Best
              </Label>
              <span className="font-mono text-xl font-semibold tabular-nums">
                {highScore === null ? "—" : highScore.toLocaleString()}
              </span>
            </div>
          </div>

          <div className="flex flex-wrap gap-3">
            <ButtonLink href="/arcade" variant="accent">
              Explore Arcade
              <ArrowRight aria-hidden="true" className="size-4" />
            </ButtonLink>
            <ButtonLink href="/play" variant="secondary">
              Bug Blitz
            </ButtonLink>
          </div>
        </div>
      </div>
    </section>
  );
}
