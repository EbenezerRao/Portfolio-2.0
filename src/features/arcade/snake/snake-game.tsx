"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  Gauge,
  Pause,
  Play,
  RotateCcw,
  Trophy,
  Volume2,
  VolumeX,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/typography";
import { useLocalHighScore } from "@/features/arcade/use-local-high-score";
import { cn } from "@/lib/cn";

import {
  GRID_SIZE,
  createInitialSnakeState,
  pointKey,
  queueDirection,
  speedLevel,
  stepSnake,
  tickDurationMs,
  type Direction,
  type SnakeState,
} from "./engine";
import { playEatSound, playGameOverSound } from "./sound";

const SWIPE_THRESHOLD_PX = 24;

export function SnakeGame() {
  const { highScore, saveHighScore } = useLocalHighScore("snake:high-score");
  const [state, setState] = useState<SnakeState>(() =>
    createInitialSnakeState(0),
  );
  const [muted, setMuted] = useState(false);
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);

  const startOrRestart = useCallback(() => {
    setState({
      ...createInitialSnakeState(highScore ?? 0, Math.random),
      status: "playing",
    });
  }, [highScore]);

  const togglePause = useCallback(() => {
    setState((prev) => {
      if (prev.status === "playing") return { ...prev, status: "paused" };
      if (prev.status === "paused") return { ...prev, status: "playing" };
      return prev;
    });
  }, []);

  const steer = useCallback((dir: Direction) => {
    setState((prev) => {
      if (prev.status === "idle") {
        const started: SnakeState = {
          ...createInitialSnakeState(prev.previousBest, Math.random),
          status: "playing",
        };
        return queueDirection(started, dir);
      }
      return queueDirection(prev, dir);
    });
  }, []);

  /* Continuous game loop with dynamic tick speed */
  const tickMs = tickDurationMs(state.score);
  useEffect(() => {
    if (state.status !== "playing") return;
    const id = window.setInterval(() => {
      setState((prev) => {
        const { state: next, ate, crashed } = stepSnake(prev, Math.random);
        if (ate && !muted) playEatSound();
        if (crashed && !muted) playGameOverSound();
        return next;
      });
    }, tickMs);
    return () => window.clearInterval(id);
  }, [state.status, tickMs, muted]);

  /* Persist best score whenever score grows or game ends */
  useEffect(() => {
    if (state.score > 0) saveHighScore(state.score);
  }, [state.score, saveHighScore]);

  /* Keyboard controls: Arrow keys, WASD, Space/P to pause, R to restart */
  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const key = e.key.toLowerCase();

      const dirMap: Record<string, Direction> = {
        arrowup: "UP",
        w: "UP",
        arrowdown: "DOWN",
        s: "DOWN",
        arrowleft: "LEFT",
        a: "LEFT",
        arrowright: "RIGHT",
        d: "RIGHT",
      };

      if (key in dirMap) {
        e.preventDefault();
        steer(dirMap[key]);
        return;
      }

      if (key === " " || key === "p") {
        e.preventDefault();
        if (state.status === "idle" || state.status === "over") {
          startOrRestart();
        } else {
          togglePause();
        }
        return;
      }

      if (key === "r" && state.status !== "idle") {
        e.preventDefault();
        startOrRestart();
      }
    }

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [steer, togglePause, startOrRestart, state.status]);

  /* Touch swipe controls on the board */
  function handleTouchStart(e: React.TouchEvent) {
    const touch = e.touches[0];
    if (!touch) return;
    touchStartRef.current = { x: touch.clientX, y: touch.clientY };
  }

  function handleTouchEnd(e: React.TouchEvent) {
    const start = touchStartRef.current;
    const touch = e.changedTouches[0];
    touchStartRef.current = null;
    if (!start || !touch) return;

    const dx = touch.clientX - start.x;
    const dy = touch.clientY - start.y;
    if (Math.abs(dx) < SWIPE_THRESHOLD_PX && Math.abs(dy) < SWIPE_THRESHOLD_PX) {
      return;
    }

    if (Math.abs(dx) > Math.abs(dy)) {
      steer(dx > 0 ? "RIGHT" : "LEFT");
    } else {
      steer(dy > 0 ? "DOWN" : "UP");
    }
  }

  const headKey = pointKey(state.snake[0]);
  const bodyKeys = new Set(state.snake.slice(1).map(pointKey));
  const foodKey = pointKey(state.food);
  const isNewRecord = state.score > 0 && state.score > state.previousBest;

  return (
    <div className="grid gap-6 lg:grid-cols-12 lg:items-start">
      {/* Left: Board + HUD */}
      <div className="flex flex-col gap-4 lg:col-span-7">
        {/* HUD */}
        <div className="grid grid-cols-3 divide-x divide-line-subtle overflow-hidden rounded-md border-[1.5px] border-line bg-surface shadow-hard-sm">
          <div className="flex flex-col gap-0.5 px-4 py-3">
            <Label>Score</Label>
            <span className="font-mono text-2xl font-semibold tabular-nums text-foreground">
              {state.score}
            </span>
          </div>
          <div className="flex flex-col gap-0.5 px-4 py-3">
            <span className="inline-flex items-center gap-1.5 font-mono text-label uppercase text-muted">
              <Trophy aria-hidden="true" className="size-3 text-accent" />
              Best
            </span>
            <span className="font-mono text-2xl font-semibold tabular-nums text-foreground">
              {highScore === null ? "—" : highScore}
            </span>
          </div>
          <div className="flex flex-col gap-0.5 px-4 py-3">
            <span className="inline-flex items-center gap-1.5 font-mono text-label uppercase text-muted">
              <Gauge aria-hidden="true" className="size-3 text-accent" />
              Speed
            </span>
            <span className="font-mono text-2xl font-semibold tabular-nums text-foreground">
              Lv.{speedLevel(state.score)}
            </span>
          </div>
        </div>

        {/* Grid stage */}
        <div
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          className="relative mx-auto aspect-square w-full max-w-[30rem] touch-none select-none overflow-hidden rounded-md border-[1.5px] border-line bg-surface p-2 shadow-hard"
        >
          <div
            role="img"
            aria-label={`Snake board, score ${state.score}, status ${state.status}`}
            className="grid h-full w-full gap-[2px] rounded-sm bg-line-subtle/50 p-[2px]"
            style={{
              gridTemplateColumns: `repeat(${GRID_SIZE}, minmax(0, 1fr))`,
              gridTemplateRows: `repeat(${GRID_SIZE}, minmax(0, 1fr))`,
            }}
          >
            {Array.from({ length: GRID_SIZE * GRID_SIZE }).map((_, idx) => {
              const x = idx % GRID_SIZE;
              const y = Math.floor(idx / GRID_SIZE);
              const key = `${x},${y}`;
              const isHead = key === headKey;
              const isBody = bodyKeys.has(key);
              const isFood = key === foodKey;

              return (
                <div
                  key={key}
                  className={cn(
                    "rounded-[2px] transition-colors duration-75",
                    isHead
                      ? "bg-foreground"
                      : isBody
                        ? "bg-foreground/75"
                        : isFood
                          ? "rounded-full bg-accent"
                          : "bg-background",
                  )}
                />
              );
            })}
          </div>

          {/* Idle / Paused / Game Over Overlay */}
          {state.status !== "playing" && (
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 bg-background/85 p-6 text-center backdrop-blur-xs">
              {state.status === "idle" && (
                <>
                  <Label tone="accent">Classic Arcade</Label>
                  <p className="font-display text-display-md text-foreground">
                    Ready to play?
                  </p>
                  <p className="max-w-xs text-sm text-muted">
                    Use Arrow keys, WASD, or swipe on the board to steer.
                  </p>
                  <Button variant="accent" onClick={startOrRestart}>
                    <Play aria-hidden="true" className="size-4" />
                    Start Game
                  </Button>
                </>
              )}

              {state.status === "paused" && (
                <>
                  <Label tone="accent">Paused</Label>
                  <p className="font-display text-display-md text-foreground">
                    Take a breather
                  </p>
                  <div className="flex flex-wrap justify-center gap-3">
                    <Button variant="accent" onClick={togglePause}>
                      <Play aria-hidden="true" className="size-4" />
                      Resume
                    </Button>
                    <Button variant="secondary" onClick={startOrRestart}>
                      <RotateCcw aria-hidden="true" className="size-4" />
                      Restart
                    </Button>
                  </div>
                </>
              )}

              {state.status === "over" && (
                <>
                  <Label tone="accent">Game Over</Label>
                  <p className="font-display text-display-md text-foreground">
                    {state.score} <span className="text-muted">pts</span>
                  </p>
                  {isNewRecord && (
                    <span className="inline-flex items-center gap-1.5 rounded-sm bg-accent px-3 py-1 font-mono text-label uppercase text-accent-foreground">
                      <Trophy aria-hidden="true" className="size-3.5" />
                      New Best Score
                    </span>
                  )}
                  <div className="flex flex-wrap justify-center gap-3 pt-1">
                    <Button variant="accent" onClick={startOrRestart}>
                      <RotateCcw aria-hidden="true" className="size-4" />
                      Play Again
                    </Button>
                    <Link
                      href="/arcade"
                      className="inline-flex h-12 items-center gap-2 rounded-sm border-[1.5px] border-line bg-surface px-5 font-mono text-label uppercase text-foreground shadow-hard-sm transition-[translate,box-shadow] hover:-translate-y-0.5 hover:shadow-hard"
                    >
                      All Games
                    </Link>
                  </div>
                </>
              )}
            </div>
          )}
        </div>

        {/* Mobile D-pad controls */}
        <div
          aria-label="Touch directional controls"
          className="mx-auto grid w-44 grid-cols-3 gap-2 sm:hidden"
        >
          <div />
          <button
            type="button"
            aria-label="Move up"
            onClick={() => steer("UP")}
            className="grid aspect-square place-items-center rounded-sm border-[1.5px] border-line bg-surface text-foreground shadow-hard-sm active:translate-0.5 active:shadow-none"
          >
            <ArrowUp aria-hidden="true" className="size-5" />
          </button>
          <div />
          <button
            type="button"
            aria-label="Move left"
            onClick={() => steer("LEFT")}
            className="grid aspect-square place-items-center rounded-sm border-[1.5px] border-line bg-surface text-foreground shadow-hard-sm active:translate-0.5 active:shadow-none"
          >
            <ArrowLeft aria-hidden="true" className="size-5" />
          </button>
          <button
            type="button"
            aria-label="Move down"
            onClick={() => steer("DOWN")}
            className="grid aspect-square place-items-center rounded-sm border-[1.5px] border-line bg-surface text-foreground shadow-hard-sm active:translate-0.5 active:shadow-none"
          >
            <ArrowDown aria-hidden="true" className="size-5" />
          </button>
          <button
            type="button"
            aria-label="Move right"
            onClick={() => steer("RIGHT")}
            className="grid aspect-square place-items-center rounded-sm border-[1.5px] border-line bg-surface text-foreground shadow-hard-sm active:translate-0.5 active:shadow-none"
          >
            <ArrowRight aria-hidden="true" className="size-5" />
          </button>
        </div>
      </div>

      {/* Right: Controls & Rules */}
      <aside className="flex flex-col gap-4 lg:col-span-5">
        <div className="flex flex-wrap gap-3 rounded-md border border-line-subtle bg-surface p-5">
          {state.status === "idle" || state.status === "over" ? (
            <Button size="sm" variant="accent" onClick={startOrRestart}>
              <Play aria-hidden="true" className="size-3.5" />
              {state.status === "over" ? "Play Again" : "Start"}
            </Button>
          ) : (
            <Button size="sm" variant="primary" onClick={togglePause}>
              {state.status === "paused" ? (
                <>
                  <Play aria-hidden="true" className="size-3.5" />
                  Resume
                </>
              ) : (
                <>
                  <Pause aria-hidden="true" className="size-3.5" />
                  Pause
                </>
              )}
            </Button>
          )}

          <Button size="sm" variant="secondary" onClick={startOrRestart}>
            <RotateCcw aria-hidden="true" className="size-3.5" />
            Restart
          </Button>

          <Button
            size="sm"
            variant="secondary"
            aria-pressed={muted}
            onClick={() => setMuted((m) => !m)}
          >
            {muted ? (
              <>
                <VolumeX aria-hidden="true" className="size-3.5" />
                Muted
              </>
            ) : (
              <>
                <Volume2 aria-hidden="true" className="size-3.5 text-accent" />
                Sound On
              </>
            )}
          </Button>
        </div>

        <div className="flex flex-col gap-3 rounded-md border border-line-subtle bg-surface-sunken p-5">
          <Label tone="default">Controls</Label>
          <dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-2 text-sm">
            <dt className="font-mono text-xs text-foreground">Arrows / WASD</dt>
            <dd className="text-muted">Steer the snake</dd>
            <dt className="font-mono text-xs text-foreground">Space / P</dt>
            <dd className="text-muted">Start, pause, or resume</dd>
            <dt className="font-mono text-xs text-foreground">R</dt>
            <dd className="text-muted">Restart immediately</dd>
            <dt className="font-mono text-xs text-foreground">Swipe / D-pad</dt>
            <dd className="text-muted">Mobile touch controls</dd>
          </dl>
          <p className="border-t border-line-subtle pt-3 text-xs text-muted">
            Every food pellet grows your snake by 1 and increases speed up to
            Level 10. Best score is saved locally in this browser.
          </p>
        </div>
      </aside>
    </div>
  );
}
