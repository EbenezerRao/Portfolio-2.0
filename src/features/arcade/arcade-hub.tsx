"use client";

import Link from "next/link";
import { ArrowRight, Bug, Gamepad2, Grid2x2, Trophy } from "lucide-react";

import { Heading, Label, Text } from "@/components/ui/typography";
import { useLocalHighScore } from "@/features/arcade/use-local-high-score";

function BugBlitzPreview() {
  return (
    <div
      aria-hidden="true"
      className="flex h-full flex-col justify-between bg-foreground p-4 font-mono text-[0.6875rem] text-background"
    >
      <div className="flex items-center justify-between opacity-70">
        <span>00:45</span>
        <span className="text-accent">2.5× COMBO</span>
      </div>
      <div className="space-y-1 text-left">
        <p className="opacity-60">1  if (user.role = &quot;admin&quot;) &#123;</p>
        <p className="rounded-xs bg-accent/25 px-1.5 py-0.5 text-accent">
          2    return true; // bug!
        </p>
        <p className="opacity-60">3  &#125;</p>
      </div>
      <div className="h-1 w-full overflow-hidden rounded-full bg-background/20">
        <div className="h-full w-2/3 bg-accent" />
      </div>
    </div>
  );
}

function SnakePreview() {
  const snakeCells = new Set([18, 19, 20, 21, 13, 5]);
  const headCell = 5;
  const foodCell = 10;

  return (
    <div
      aria-hidden="true"
      className="flex h-full items-center justify-center bg-surface-sunken p-4"
    >
      <div className="grid aspect-square w-28 grid-cols-8 gap-0.5 rounded-sm border border-line-subtle bg-background p-1.5">
        {Array.from({ length: 32 }).map((_, idx) => (
          <span
            key={idx}
            className={
              idx === headCell
                ? "rounded-[2px] bg-foreground"
                : snakeCells.has(idx)
                  ? "rounded-[2px] bg-foreground/70"
                  : idx === foodCell
                    ? "rounded-full bg-accent"
                    : "rounded-[1px] bg-surface-sunken"
            }
          />
        ))}
      </div>
    </div>
  );
}

function Game2048Preview() {
  const tiles = [
    { v: "2", cls: "bg-surface text-foreground border-line-subtle" },
    { v: "4", cls: "bg-surface-sunken text-foreground border-line-subtle" },
    { v: "16", cls: "bg-accent/25 text-foreground border-accent/40" },
    { v: "64", cls: "bg-accent/60 text-foreground border-accent" },
    { v: "", cls: "bg-surface-sunken/60 border-transparent" },
    { v: "8", cls: "bg-accent/15 text-foreground border-accent/30" },
    { v: "256", cls: "bg-accent text-accent-foreground border-line" },
    { v: "2048", cls: "bg-foreground text-background border-line" },
  ];

  return (
    <div
      aria-hidden="true"
      className="flex h-full items-center justify-center bg-surface-sunken p-4"
    >
      <div className="grid w-44 grid-cols-4 gap-1.5 rounded-sm border border-line-subtle bg-background p-2">
        {tiles.map((t, i) => (
          <span
            key={i}
            className={`grid aspect-square place-items-center rounded-[2px] border font-mono text-[0.625rem] font-semibold ${t.cls}`}
          >
            {t.v}
          </span>
        ))}
      </div>
    </div>
  );
}

export function ArcadeHub() {
  const bugBlitz = useLocalHighScore("bug-blitz:high-score");
  const snake = useLocalHighScore("snake:high-score");
  const game2048 = useLocalHighScore("2048:high-score");

  const games = [
    {
      id: "bug-blitz",
      title: "Bug Blitz",
      category: "Coding Sprint",
      meta: "45s · 3 Tiers · JS / React / Python",
      description:
        "Spot real production bugs under pressure. Build streak multipliers and beat your local best score.",
      href: "/play",
      icon: Bug,
      highScore: bugBlitz.highScore,
      preview: <BugBlitzPreview />,
    },
    {
      id: "snake",
      title: "Snake",
      category: "Classic Arcade",
      meta: "Grid · Speed Scaling · Keyboard & Touch",
      description:
        "Steer the snake, collect food, and survive as the pace accelerates with every point.",
      href: "/arcade/snake",
      icon: Gamepad2,
      highScore: snake.highScore,
      preview: <SnakePreview />,
    },
    {
      id: "2048",
      title: "2048",
      category: "Number Puzzle",
      meta: "4×4 Board · Merge · Endless Mode",
      description:
        "Slide and combine matching tiles to reach 2048 — then keep pushing for a higher score.",
      href: "/arcade/2048",
      icon: Grid2x2,
      highScore: game2048.highScore,
      preview: <Game2048Preview />,
    },
  ] as const;

  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {games.map((game) => {
        const Icon = game.icon;
        return (
          <article
            key={game.id}
            className="group flex flex-col overflow-hidden rounded-md border-[1.5px] border-line bg-surface shadow-hard-sm transition-[transform,box-shadow] duration-200 ease-out-expo hover:-translate-y-1 hover:shadow-hard"
          >
            <div className="relative h-44 w-full overflow-hidden border-b border-line-subtle">
              {game.preview}
              <span className="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-sm border border-line bg-background/95 px-2.5 py-1 font-mono text-[0.6875rem] uppercase tracking-[0.06em] text-foreground">
                <Icon aria-hidden="true" className="size-3 text-accent" />
                {game.category}
              </span>
            </div>

            <div className="flex flex-1 flex-col justify-between gap-5 p-6">
              <div className="flex flex-col gap-2.5">
                <Label tone="muted">{game.meta}</Label>
                <Heading as="h2" size="heading">
                  {game.title}
                </Heading>
                <Text size="sm" tone="muted" className="leading-relaxed">
                  {game.description}
                </Text>
              </div>

              <div className="flex items-center justify-between gap-4 border-t border-line-subtle pt-4">
                <div className="flex items-center gap-2 font-mono text-xs text-muted">
                  <Trophy aria-hidden="true" className="size-3.5 text-accent" />
                  <span>Best:</span>
                  <span className="font-semibold text-foreground tabular-nums">
                    {game.highScore === null
                      ? "—"
                      : game.highScore.toLocaleString()}
                  </span>
                </div>

                <Link
                  href={game.href}
                  className="inline-flex h-9 items-center gap-2 rounded-sm border-[1.5px] border-line bg-accent px-4 font-mono text-label uppercase text-accent-foreground shadow-hard-sm transition-[translate,box-shadow] duration-150 hover:-translate-y-0.5 hover:shadow-hard active:translate-0.5 active:shadow-none"
                >
                  <span>Play Now</span>
                  <ArrowRight aria-hidden="true" className="size-3.5" />
                </Link>
              </div>
            </div>
          </article>
        );
      })}
    </div>
  );
}
