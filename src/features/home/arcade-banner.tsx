"use client";

import { ArrowRight, Bug, Flame, Timer, Trophy } from "lucide-react";

import { ButtonLink } from "@/components/ui/button";
import { Heading, Label, Text } from "@/components/ui/typography";
import { useHighScore } from "@/features/arcade/bug-blitz/use-high-score";

/**
 * Prominent homepage entry point for the Developer Arcade (`/play`).
 * Reads the player's local Bug Blitz high score when available.
 */
export function ArcadeBanner() {
  const { highScore } = useHighScore();

  return (
    <section aria-labelledby="arcade-cta-title" className="py-10 sm:py-14">
      <div className="grid gap-8 overflow-hidden rounded-md border-[1.5px] border-line bg-foreground p-6 text-background shadow-hard md:grid-cols-12 md:items-center sm:p-10">
        <div className="flex flex-col gap-4 md:col-span-8">
          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-1.5 rounded-sm bg-accent px-2.5 py-1 font-mono text-label uppercase text-accent-foreground">
              <Bug aria-hidden="true" className="size-3.5" />
              Developer Arcade
            </span>
            <span className="inline-flex items-center gap-1.5 font-mono text-label uppercase opacity-75">
              <Timer aria-hidden="true" className="size-3.5" />
              45s Sprint · JS / React / Python
            </span>
          </div>

          <Heading id="arcade-cta-title" as="h2" size="display-md">
            Think you can out-debug the clock?
          </Heading>

          <Text tone="current" className="max-w-prose opacity-80">
            Play <strong>Bug Blitz</strong> — a 45-second code debugging
            challenge with escalating difficulty, streak multipliers, and
            real-world JavaScript, React, FastAPI, and SQL bugs.
          </Text>
        </div>

        <div className="flex flex-col items-start gap-4 md:col-span-4 md:items-end">
          <div className="flex items-center gap-4 rounded-sm border border-background/20 bg-background/10 px-4 py-3">
            <Trophy aria-hidden="true" className="size-5 text-accent" />
            <div className="flex flex-col">
              <Label tone="current" className="opacity-70">
                Your Best Score
              </Label>
              <span className="font-mono text-xl font-semibold tabular-nums">
                {highScore === null ? "—" : highScore.toLocaleString()}
              </span>
            </div>
            <Flame aria-hidden="true" className="ml-2 size-4 text-accent opacity-80" />
          </div>

          <ButtonLink href="/play" variant="accent">
            Launch Bug Blitz
            <ArrowRight aria-hidden="true" className="size-4" />
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
