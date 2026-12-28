"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  RotateCcw,
  Sparkles,
  Trophy,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/typography";
import { useLocalHighScore } from "@/features/arcade/use-local-high-score";
import { cn } from "@/lib/cn";

import {
  createInitial2048State,
  move2048,
  type Game2048State,
  type MoveDirection,
} from "./engine";

const SWIPE_THRESHOLD_PX = 24;

function tileClasses(value: number): string {
  switch (value) {
    case 2:
      return "bg-surface text-foreground border-line-subtle";
    case 4:
      return "bg-surface-sunken text-foreground border-line-subtle";
    case 8:
      return "bg-accent/20 text-foreground border-accent/40";
    case 16:
      return "bg-accent/35 text-foreground border-accent/60";
    case 32:
      return "bg-accent/55 text-foreground border-accent";
    case 64:
      return "bg-accent/80 text-accent-foreground border-line";
    case 128:
      return "bg-accent text-accent-foreground border-line";
    case 256:
      return "bg-foreground/85 text-background border-line";
    case 512:
      return "bg-foreground/92 text-background border-line";
    case 1024:
      return "bg-foreground text-background border-accent";
    default:
      return "bg-foreground text-accent border-accent shadow-hard-sm";
  }
}

export function Game2048() {
  const { highScore, saveHighScore } = useLocalHighScore("2048:high-score");
  const prefersReducedMotion = useReducedMotion();
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);

  // Deterministic initial board so SSR & hydration match cleanly;
  // every move and "New Game" uses Math.random.
  const [state, setState] = useState<Game2048State>(() =>
    createInitial2048State(0, () => 0.1),
  );

  const newGame = useCallback(() => {
    setState(createInitial2048State(highScore ?? 0, Math.random));
  }, [highScore]);

  const handleMove = useCallback((dir: MoveDirection) => {
    setState((prev) => move2048(prev, dir, Math.random));
  }, []);

  const keepPlaying = useCallback(() => {
    setState((prev) => ({ ...prev, continueAfterWin: true }));
  }, []);

  useEffect(() => {
    if (state.score > 0) saveHighScore(state.score);
  }, [state.score, saveHighScore]);

  /* Keyboard Arrow keys + WASD */
  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const key = e.key.toLowerCase();

      const map: Record<string, MoveDirection> = {
        arrowup: "UP",
        w: "UP",
        arrowdown: "DOWN",
        s: "DOWN",
        arrowleft: "LEFT",
        a: "LEFT",
        arrowright: "RIGHT",
        d: "RIGHT",
      };

      if (key in map) {
        e.preventDefault();
        handleMove(map[key]);
      }
    }

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [handleMove]);

  function handleTouchStart(e: React.TouchEvent) {
    const t = e.touches[0];
    if (!t) return;
    touchStartRef.current = { x: t.clientX, y: t.clientY };
  }

  function handleTouchEnd(e: React.TouchEvent) {
    const start = touchStartRef.current;
    const t = e.changedTouches[0];
    touchStartRef.current = null;
    if (!start || !t) return;

    const dx = t.clientX - start.x;
    const dy = t.clientY - start.y;
    if (Math.abs(dx) < SWIPE_THRESHOLD_PX && Math.abs(dy) < SWIPE_THRESHOLD_PX) {
      return;
    }

    if (Math.abs(dx) > Math.abs(dy)) {
      handleMove(dx > 0 ? "RIGHT" : "LEFT");
    } else {
      handleMove(dy > 0 ? "DOWN" : "UP");
    }
  }

  const showWinOverlay = state.won && !state.continueAfterWin;
  const isNewRecord = state.score > 0 && state.score > state.previousBest;

  return (
    <div className="grid gap-6 lg:grid-cols-12 lg:items-start">
      {/* Left: HUD + 4x4 Board */}
      <div className="flex flex-col gap-4 lg:col-span-7">
        <div className="grid grid-cols-3 divide-x divide-line-subtle overflow-hidden rounded-md border-[1.5px] border-line bg-surface shadow-hard-sm">
          <div className="flex flex-col gap-0.5 px-4 py-3">
            <Label>Score</Label>
            <span className="font-mono text-2xl font-semibold tabular-nums text-foreground">
              {state.score.toLocaleString()}
            </span>
          </div>
          <div className="flex flex-col gap-0.5 px-4 py-3">
            <span className="inline-flex items-center gap-1.5 font-mono text-label uppercase text-muted">
              <Trophy aria-hidden="true" className="size-3 text-accent" />
              Best
            </span>
            <span className="font-mono text-2xl font-semibold tabular-nums text-foreground">
              {highScore === null ? "—" : highScore.toLocaleString()}
            </span>
          </div>
          <div className="flex flex-col gap-0.5 px-4 py-3">
            <Label>Top Tile</Label>
            <span className="font-mono text-2xl font-semibold tabular-nums text-accent">
              {state.highestTile}
            </span>
          </div>
        </div>

        {/* 4x4 Grid */}
        <div
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          className="relative mx-auto aspect-square w-full max-w-[28rem] touch-none select-none overflow-hidden rounded-md border-[1.5px] border-line bg-surface-sunken p-3 shadow-hard"
        >
          <div
            role="grid"
            aria-label={`2048 board, score ${state.score}`}
            className="grid h-full w-full grid-cols-4 grid-rows-4 gap-2.5"
          >
            {state.board.flatMap((row, r) =>
              row.map((cell, c) => (
                <div
                  key={`${r}-${c}`}
                  role="gridcell"
                  className="relative rounded-sm border border-line-subtle/60 bg-background/70"
                >
                  {cell && (
                    <motion.div
                      key={cell.id}
                      initial={
                        prefersReducedMotion
                          ? false
                          : cell.isNew
                            ? { scale: 0.6, opacity: 0 }
                            : cell.merged
                              ? { scale: 1.15 }
                              : false
                      }
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
                      className={cn(
                        "grid h-full w-full place-items-center rounded-sm border font-mono font-bold tabular-nums",
                        cell.value >= 1024
                          ? "text-lg sm:text-2xl"
                          : cell.value >= 128
                            ? "text-xl sm:text-3xl"
                            : "text-2xl sm:text-3xl",
                        tileClasses(cell.value),
                      )}
                    >
                      {cell.value}
                    </motion.div>
                  )}
                </div>
              )),
            )}
          </div>

          {/* Win overlay (with option to continue) */}
          {showWinOverlay && (
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 bg-background/88 p-6 text-center backdrop-blur-xs">
              <span className="inline-flex items-center gap-1.5 rounded-sm bg-accent px-3 py-1 font-mono text-label uppercase text-accent-foreground">
                <Sparkles aria-hidden="true" className="size-3.5" />
                2048 Reached
              </span>
              <p className="font-display text-display-md text-foreground">
                You won!
              </p>
              <p className="max-w-xs text-sm text-muted">
                Keep combining tiles in endless mode or start a fresh board.
              </p>
              <div className="flex flex-wrap justify-center gap-3">
                <Button variant="accent" onClick={keepPlaying}>
                  Keep Playing
                </Button>
                <Button variant="secondary" onClick={newGame}>
                  <RotateCcw aria-hidden="true" className="size-4" />
                  New Game
                </Button>
              </div>
            </div>
          )}

          {/* Game Over overlay */}
          {state.gameOver && (
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 bg-background/88 p-6 text-center backdrop-blur-xs">
              <Label tone="accent">No Moves Left</Label>
              <p className="font-display text-display-md text-foreground">
                {state.score.toLocaleString()}{" "}
                <span className="text-muted">pts</span>
              </p>
              {isNewRecord && (
                <span className="inline-flex items-center gap-1.5 rounded-sm bg-accent px-3 py-1 font-mono text-label uppercase text-accent-foreground">
                  <Trophy aria-hidden="true" className="size-3.5" />
                  New Best Score
                </span>
              )}
              <div className="flex flex-wrap justify-center gap-3 pt-1">
                <Button variant="accent" onClick={newGame}>
                  <RotateCcw aria-hidden="true" className="size-4" />
                  Try Again
                </Button>
                <Link
                  href="/arcade"
                  className="inline-flex h-12 items-center gap-2 rounded-sm border-[1.5px] border-line bg-surface px-5 font-mono text-label uppercase text-foreground shadow-hard-sm transition-[translate,box-shadow] hover:-translate-y-0.5 hover:shadow-hard"
                >
                  All Games
                </Link>
              </div>
            </div>
          )}
        </div>

        {/* Mobile directional buttons */}
        <div
          aria-label="Touch slide controls"
          className="mx-auto grid w-44 grid-cols-3 gap-2 sm:hidden"
        >
          <div />
          <button
            type="button"
            aria-label="Slide up"
            onClick={() => handleMove("UP")}
            className="grid aspect-square place-items-center rounded-sm border-[1.5px] border-line bg-surface text-foreground shadow-hard-sm active:translate-0.5 active:shadow-none"
          >
            <ArrowUp aria-hidden="true" className="size-5" />
          </button>
          <div />
          <button
            type="button"
            aria-label="Slide left"
            onClick={() => handleMove("LEFT")}
            className="grid aspect-square place-items-center rounded-sm border-[1.5px] border-line bg-surface text-foreground shadow-hard-sm active:translate-0.5 active:shadow-none"
          >
            <ArrowLeft aria-hidden="true" className="size-5" />
          </button>
          <button
            type="button"
            aria-label="Slide down"
            onClick={() => handleMove("DOWN")}
            className="grid aspect-square place-items-center rounded-sm border-[1.5px] border-line bg-surface text-foreground shadow-hard-sm active:translate-0.5 active:shadow-none"
          >
            <ArrowDown aria-hidden="true" className="size-5" />
          </button>
          <button
            type="button"
            aria-label="Slide right"
            onClick={() => handleMove("RIGHT")}
            className="grid aspect-square place-items-center rounded-sm border-[1.5px] border-line bg-surface text-foreground shadow-hard-sm active:translate-0.5 active:shadow-none"
          >
            <ArrowRight aria-hidden="true" className="size-5" />
          </button>
        </div>
      </div>

      {/* Right: Actions & Instructions */}
      <aside className="flex flex-col gap-4 lg:col-span-5">
        <div className="flex flex-wrap gap-3 rounded-md border border-line-subtle bg-surface p-5">
          <Button size="sm" variant="accent" onClick={newGame}>
            <RotateCcw aria-hidden="true" className="size-3.5" />
            New Game
          </Button>
          {state.won && !state.continueAfterWin && (
            <Button size="sm" variant="secondary" onClick={keepPlaying}>
              Keep Playing
            </Button>
          )}
        </div>

        <div className="flex flex-col gap-3 rounded-md border border-line-subtle bg-surface-sunken p-5">
          <Label tone="default">How to Play</Label>
          <dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-2 text-sm">
            <dt className="font-mono text-xs text-foreground">Arrows / WASD</dt>
            <dd className="text-muted">Slide all tiles in one direction</dd>
            <dt className="font-mono text-xs text-foreground">Swipe / Pad</dt>
            <dd className="text-muted">Swipe on the grid on touch screens</dd>
          </dl>
          <p className="border-t border-line-subtle pt-3 text-xs leading-relaxed text-muted">
            When two tiles with the same number collide, they merge into their
            sum. Reach <strong>2048</strong> to win — then continue playing for
            a higher best score.
          </p>
        </div>
      </aside>
    </div>
  );
}
