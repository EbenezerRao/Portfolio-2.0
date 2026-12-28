"use client";

import Link from "next/link";
import { useCallback, useEffect, useReducer, useRef, type ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";
import {
  ArrowLeft,
  ArrowRight,
  Bug,
  Check,
  Flame,
  RotateCcw,
  Timer,
  Trophy,
  X,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/cn";

import {
  GAME_DURATION_MS,
  WRONG_ANSWER_PENALTY_MS,
  accuracy,
  comboMultiplier,
  gameReducer,
  getQuestion,
  initialState,
  levelFor,
  pickQuestion,
  type GameState,
} from "./engine";
import { questions } from "./questions";
import { useHighScore } from "./use-high-score";

const CHOICE_KEYS = ["A", "B", "C", "D"] as const;
const AUTO_ADVANCE_MS = 1100;
const TICK_MS = 100;

/* ============================================================================
   Root
   ========================================================================== */

export function BugBlitz() {
  const [state, dispatch] = useReducer(gameReducer, initialState);
  const { highScore, saveHighScore } = useHighScore();

  const start = useCallback(() => {
    dispatch({
      type: "START",
      firstId: pickQuestion(1, [], Math.random),
      previousBest: highScore ?? 0,
    });
  }, [highScore]);

  const next = useCallback(() => {
    dispatch({
      type: "NEXT",
      nextId: pickQuestion(
        levelFor(state.correctCount),
        state.usedIds,
        Math.random,
        state.currentId,
      ),
    });
  }, [state.correctCount, state.usedIds, state.currentId]);

  const answer = useCallback((choice: number) => {
    dispatch({ type: "ANSWER", choice });
  }, []);

  /* Countdown — paused while feedback is visible. */
  useEffect(() => {
    if (state.status !== "playing" || state.selected !== null) return;
    let last = performance.now();
    const id = window.setInterval(() => {
      const now = performance.now();
      dispatch({ type: "TICK", deltaMs: now - last });
      last = now;
    }, TICK_MS);
    return () => window.clearInterval(id);
  }, [state.status, state.selected]);

  /* Auto-advance after a correct answer; incorrect answers wait for "Next". */
  const lastAnswer = state.answers.at(-1);
  const answeredCorrectly = state.selected !== null && lastAnswer?.correct === true;
  useEffect(() => {
    if (!answeredCorrectly) return;
    const id = window.setTimeout(next, AUTO_ADVANCE_MS);
    return () => window.clearTimeout(id);
  }, [answeredCorrectly, next]);

  /* Persist a new record when the run ends. */
  useEffect(() => {
    if (state.status === "over") saveHighScore(state.score);
  }, [state.status, state.score, saveHighScore]);

  /* Keyboard controls. */
  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (event.metaKey || event.ctrlKey || event.altKey) return;
      const target = event.target as HTMLElement | null;
      const onControl = Boolean(target?.closest("button, a, input, textarea"));
      const key = event.key.toLowerCase();

      if (state.status !== "playing") {
        if (key === "enter" && !onControl) {
          event.preventDefault();
          start();
        }
        return;
      }

      if (state.selected === null) {
        const index = ["1", "2", "3", "4"].indexOf(key) !== -1
          ? Number(key) - 1
          : ["a", "b", "c", "d"].indexOf(key);
        if (index >= 0) {
          event.preventDefault();
          answer(index);
        }
        return;
      }

      if ((key === "enter" || key === "arrowright" || key === " ") && !onControl) {
        event.preventDefault();
        next();
      }
    }

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [state.status, state.selected, start, next, answer]);

  return (
    <div className="flex flex-col gap-6">
      {state.status === "idle" && <IntroScreen highScore={highScore} onStart={start} />}
      {state.status === "playing" && (
        <PlayScreen state={state} onAnswer={answer} onNext={next} onQuit={() => dispatch({ type: "RESET" })} />
      )}
      {state.status === "over" && (
        <GameOverScreen state={state} highScore={highScore} onRestart={start} />
      )}
    </div>
  );
}

/* ============================================================================
   Intro
   ========================================================================== */

function IntroScreen({
  highScore,
  onStart,
}: {
  highScore: number | null;
  onStart: () => void;
}) {
  const rules = [
    { icon: Timer, text: `${GAME_DURATION_MS / 1000} seconds on the clock.` },
    { icon: Bug, text: "Read the snippet, pick the real bug from four options." },
    { icon: Flame, text: "Every 3 correct in a row adds +0.5× to your combo (max 3×)." },
    { icon: ArrowRight, text: "Questions get harder as your correct answers stack up." },
    { icon: X, text: `Wrong answers cost ${WRONG_ANSWER_PENALTY_MS / 1000}s and reset your streak.` },
  ];

  return (
    <div className="grid gap-6 lg:grid-cols-12">
      <div className="flex flex-col gap-6 rounded-md border-[1.5px] border-line bg-surface p-6 shadow-hard sm:p-8 lg:col-span-7">
        <div className="flex items-center gap-3">
          <span className="grid size-11 place-items-center rounded-sm bg-accent text-accent-foreground">
            <Bug aria-hidden="true" className="size-6" />
          </span>
          <div>
            <p className="font-mono text-label uppercase text-muted">Developer Arcade · Game 01</p>
            <h2 className="font-display text-display-md">Bug Blitz</h2>
          </div>
        </div>

        <ul className="flex flex-col gap-3">
          {rules.map(({ icon: Icon, text }) => (
            <li key={text} className="flex items-start gap-3 text-sm text-foreground">
              <Icon aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-accent" />
              <span>{text}</span>
            </li>
          ))}
        </ul>

        <div className="flex flex-wrap items-center gap-4 border-t border-line-subtle pt-6">
          <Button variant="accent" onClick={onStart}>
            Start challenge
            <ArrowRight aria-hidden="true" className="size-4" />
          </Button>
          <p className="font-mono text-label uppercase text-muted">
            or press <kbd className="rounded-sm border border-line-subtle bg-surface-sunken px-1.5 py-0.5 text-foreground">Enter</kbd>
          </p>
        </div>
      </div>

      <div className="flex flex-col gap-4 lg:col-span-5">
        <div className="flex flex-col gap-2 rounded-md border border-line-subtle bg-surface-sunken p-6">
          <p className="flex items-center gap-2 font-mono text-label uppercase text-muted">
            <Trophy aria-hidden="true" className="size-4 text-accent" />
            Your high score
          </p>
          <p className="font-mono text-display-md tabular-nums" aria-live="polite">
            {highScore === null ? "—" : highScore.toLocaleString()}
          </p>
          <p className="text-xs text-muted">Stored only in this browser.</p>
        </div>

        <div className="flex flex-col gap-3 rounded-md border border-line-subtle bg-surface p-6">
          <p className="font-mono text-label uppercase text-muted">Controls</p>
          <dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-2 text-sm">
            <dt><Kbd>1</Kbd>–<Kbd>4</Kbd> / <Kbd>A</Kbd>–<Kbd>D</Kbd></dt>
            <dd className="text-muted">Choose an answer</dd>
            <dt><Kbd>Enter</Kbd></dt>
            <dd className="text-muted">Start · next question</dd>
            <dt><span className="font-mono text-xs">Tap</span></dt>
            <dd className="text-muted">Works on touch screens too</dd>
          </dl>
          <p className="border-t border-line-subtle pt-3 text-xs text-muted">
            {questions.length} questions across JavaScript, TypeScript, React, Python &amp; SQL.
          </p>
        </div>
      </div>
    </div>
  );
}

function Kbd({ children }: { children: ReactNode }) {
  return (
    <kbd className="rounded-sm border border-line-subtle bg-surface-sunken px-1.5 py-0.5 font-mono text-xs text-foreground">
      {children}
    </kbd>
  );
}

/* ============================================================================
   Playing
   ========================================================================== */

function PlayScreen({
  state,
  onAnswer,
  onNext,
  onQuit,
}: {
  state: GameState;
  onAnswer: (choice: number) => void;
  onNext: () => void;
  onQuit: () => void;
}) {
  const question = getQuestion(state.currentId);
  const prefersReducedMotion = useReducedMotion();
  const firstChoiceRef = useRef<HTMLButtonElement>(null);
  const nextRef = useRef<HTMLButtonElement>(null);

  const answered = state.selected !== null;
  const lastAnswer = state.answers.at(-1);

  /* Move focus to the next logical control for keyboard / screen-reader users. */
  useEffect(() => {
    if (answered) nextRef.current?.focus({ preventScroll: true });
    else firstChoiceRef.current?.focus({ preventScroll: true });
  }, [answered, state.currentId]);

  if (!question) return null;

  const seconds = Math.ceil(state.timeLeftMs / 1000);
  const timePct = (state.timeLeftMs / GAME_DURATION_MS) * 100;
  const lowTime = state.timeLeftMs <= 10_000;
  const multiplier = comboMultiplier(state.streak);
  const level = levelFor(state.correctCount);
  const codeLines = question.code.split("\n");

  return (
    <div className="flex flex-col gap-5">
      {/* ---- HUD ---- */}
      <div className="overflow-hidden rounded-md border-[1.5px] border-line bg-surface shadow-hard-sm">
        <div className="grid grid-cols-2 divide-line-subtle sm:grid-cols-4 sm:divide-x">
          <HudStat label="Time" icon={Timer} highlight={lowTime}>
            <span className={cn("tabular-nums", lowTime && "text-danger")}>{seconds}s</span>
          </HudStat>
          <HudStat label="Score" icon={Trophy}>
            <span className="tabular-nums">{state.score.toLocaleString()}</span>
          </HudStat>
          <HudStat label="Combo" icon={Flame}>
            <span className="tabular-nums">
              {multiplier}× <span className="text-sm text-muted">· {state.streak} streak</span>
            </span>
          </HudStat>
          <HudStat label="Level" icon={Bug}>
            <span className="flex items-center gap-1.5" aria-label={`Level ${level} of 3`}>
              {[1, 2, 3].map((n) => (
                <span
                  key={n}
                  aria-hidden="true"
                  className={cn(
                    "h-2.5 w-6 rounded-full transition-colors duration-300",
                    n <= level ? "bg-accent" : "bg-line-subtle",
                  )}
                />
              ))}
            </span>
          </HudStat>
        </div>
        <div
          role="progressbar"
          aria-label="Time remaining"
          aria-valuemin={0}
          aria-valuemax={GAME_DURATION_MS / 1000}
          aria-valuenow={seconds}
          className="h-1.5 bg-surface-sunken"
        >
          <div
            className={cn(
              "h-full transition-[width] duration-100 ease-linear",
              lowTime ? "bg-danger" : "bg-accent",
            )}
            style={{ width: `${timePct}%` }}
          />
        </div>
      </div>

      {/* ---- Question ---- */}
      <motion.section
        key={question.id}
        aria-labelledby="bug-question"
        initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
        className="grid gap-5 lg:grid-cols-12"
      >
        <div className="flex flex-col overflow-hidden rounded-md border border-line-subtle bg-surface lg:col-span-7">
          <div className="flex items-center justify-between gap-3 border-b border-line-subtle bg-surface-sunken px-4 py-2.5">
            <span className="font-mono text-label uppercase text-muted">
              #{state.answers.length + (answered ? 0 : 1)} · {question.language}
            </span>
            <span className="font-mono text-label uppercase text-accent">
              Tier {question.difficulty}
            </span>
          </div>
          <h2 id="bug-question" className="px-4 pt-4 text-base font-semibold sm:text-lg">
            {question.prompt}
          </h2>
          <pre className="m-4 overflow-x-auto rounded-sm border border-line-subtle bg-background py-3 text-[0.8125rem] leading-relaxed">
            <code className="grid">
              {codeLines.map((line, i) => (
                <span key={i} className="grid grid-cols-[2.5rem_1fr]">
                  <span aria-hidden="true" className="select-none pr-3 text-right font-mono text-muted/70">
                    {i + 1}
                  </span>
                  <span className="pr-4 font-mono whitespace-pre">{line || " "}</span>
                </span>
              ))}
            </code>
          </pre>
        </div>

        <div className="flex flex-col gap-3 lg:col-span-5">
          <p id="choices-label" className="font-mono text-label uppercase text-muted">
            What&apos;s the bug?
          </p>
          <div role="group" aria-labelledby="choices-label" className="flex flex-col gap-2.5">
            {question.choices.map((choice, i) => {
              const isCorrect = i === question.answer;
              const isPicked = i === state.selected;
              return (
                <motion.button
                  key={choice}
                  ref={i === 0 ? firstChoiceRef : undefined}
                  type="button"
                  disabled={answered}
                  onClick={() => onAnswer(i)}
                  animate={
                    answered && isPicked && !isCorrect && !prefersReducedMotion
                      ? { x: [0, -6, 6, -4, 4, 0] }
                      : { x: 0 }
                  }
                  transition={{ duration: 0.35 }}
                  className={cn(
                    "group flex w-full items-start gap-3 rounded-sm border px-4 py-3 text-left text-sm transition-[background-color,border-color,translate,box-shadow] duration-150",
                    !answered &&
                      "border-line-subtle bg-surface hover:-translate-y-0.5 hover:border-line hover:shadow-hard-sm active:translate-y-0 active:shadow-none",
                    answered && isCorrect && "border-success bg-success/10",
                    answered && isPicked && !isCorrect && "border-danger bg-danger/10",
                    answered && !isCorrect && !isPicked && "border-line-subtle bg-surface opacity-55",
                  )}
                >
                  <span
                    className={cn(
                      "grid size-6 shrink-0 place-items-center rounded-sm border font-mono text-xs",
                      answered && isCorrect
                        ? "border-success bg-success text-background"
                        : answered && isPicked
                          ? "border-danger bg-danger text-background"
                          : "border-line-subtle bg-surface-sunken text-foreground group-hover:border-line",
                    )}
                  >
                    {answered && isCorrect ? (
                      <Check aria-hidden="true" className="size-3.5" />
                    ) : answered && isPicked ? (
                      <X aria-hidden="true" className="size-3.5" />
                    ) : (
                      CHOICE_KEYS[i]
                    )}
                  </span>
                  <span className="pt-0.5">{renderInlineCode(choice)}</span>
                  {answered && isCorrect && <span className="sr-only">(correct answer)</span>}
                </motion.button>
              );
            })}
          </div>

          {/* ---- Feedback ---- */}
          <div aria-live="polite" className="min-h-0">
            {answered && lastAnswer && (
              <motion.div
                initial={prefersReducedMotion ? false : { opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                className={cn(
                  "flex flex-col gap-3 rounded-sm border-l-4 bg-surface-sunken p-4",
                  lastAnswer.correct ? "border-success" : "border-danger",
                )}
              >
                <p
                  className={cn(
                    "font-mono text-label uppercase",
                    lastAnswer.correct ? "text-success" : "text-danger",
                  )}
                >
                  {lastAnswer.correct
                    ? `Correct · +${lastAnswer.points} pts`
                    : `Incorrect · −${WRONG_ANSWER_PENALTY_MS / 1000}s · streak reset`}
                </p>
                <p className="text-sm leading-relaxed">{renderInlineCode(question.explanation)}</p>
                <Button
                  ref={nextRef}
                  size="sm"
                  variant={lastAnswer.correct ? "secondary" : "primary"}
                  onClick={onNext}
                  className="self-start"
                >
                  {state.timeLeftMs <= 0 ? "See results" : "Next bug"}
                  <ArrowRight aria-hidden="true" className="size-3.5" />
                </Button>
              </motion.div>
            )}
          </div>
        </div>
      </motion.section>

      <div className="flex justify-end">
        <button
          type="button"
          onClick={onQuit}
          className="font-mono text-label uppercase text-muted underline-offset-4 transition-colors hover:text-foreground hover:underline"
        >
          Quit run
        </button>
      </div>
    </div>
  );
}

function HudStat({
  label,
  icon: Icon,
  highlight = false,
  children,
}: {
  label: string;
  icon: typeof Timer;
  highlight?: boolean;
  children: ReactNode;
}) {
  return (
    <div className={cn("flex flex-col gap-1 px-4 py-3", highlight && "bg-danger/5")}>
      <span className="flex items-center gap-1.5 font-mono text-label uppercase text-muted">
        <Icon aria-hidden="true" className="size-3.5" />
        {label}
      </span>
      <span className="font-mono text-xl font-semibold sm:text-2xl">{children}</span>
    </div>
  );
}

/* ============================================================================
   Game over
   ========================================================================== */

function GameOverScreen({
  state,
  highScore,
  onRestart,
}: {
  state: GameState;
  highScore: number | null;
  onRestart: () => void;
}) {
  const restartRef = useRef<HTMLButtonElement>(null);
  const isNewRecord = state.score > 0 && state.score > state.previousBest;
  const missed = state.answers.filter((a) => !a.correct);
  const highestTier = state.answers.reduce(
    (max, a) => Math.max(max, getQuestion(a.questionId)?.difficulty ?? 1),
    1,
  );

  useEffect(() => {
    restartRef.current?.focus({ preventScroll: true });
  }, []);

  const stats = [
    { label: "Accuracy", value: `${accuracy(state)}%` },
    { label: "Correct", value: `${state.correctCount}/${state.answers.length}` },
    { label: "Best streak", value: String(state.bestStreak) },
    { label: "Highest tier", value: String(highestTier) },
  ];

  return (
    <div className="grid gap-6 lg:grid-cols-12">
      <section
        aria-labelledby="game-over-title"
        className="flex flex-col gap-6 rounded-md border-[1.5px] border-line bg-surface p-6 shadow-hard sm:p-8 lg:col-span-7"
      >
        <div className="flex flex-col gap-2">
          <p className="font-mono text-label uppercase text-muted">Time&apos;s up</p>
          <h2 id="game-over-title" className="font-display text-display-md">
            {state.score.toLocaleString()} <span className="text-muted">pts</span>
          </h2>
          {isNewRecord ? (
            <p className="inline-flex w-fit items-center gap-2 rounded-sm bg-accent px-3 py-1 font-mono text-label uppercase text-accent-foreground">
              <Trophy aria-hidden="true" className="size-3.5" />
              New high score
            </p>
          ) : (
            <p className="font-mono text-label uppercase text-muted">
              High score · {(highScore ?? 0).toLocaleString()}
            </p>
          )}
        </div>

        <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-sm border border-line-subtle bg-line-subtle sm:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} className="flex flex-col gap-1 bg-surface p-4">
              <dt className="font-mono text-label uppercase text-muted">{s.label}</dt>
              <dd className="font-mono text-2xl font-semibold tabular-nums">{s.value}</dd>
            </div>
          ))}
        </dl>

        <div className="flex flex-wrap gap-3">
          <Button ref={restartRef} variant="accent" onClick={onRestart}>
            <RotateCcw aria-hidden="true" className="size-4" />
            Play again
          </Button>
          <Link
            href="/"
            className="inline-flex h-12 items-center gap-2 rounded-sm border-[1.5px] border-line bg-surface px-6 font-mono text-label uppercase shadow-hard-sm transition-[translate,box-shadow] duration-200 hover:-translate-y-0.5 hover:shadow-hard"
          >
            <ArrowLeft aria-hidden="true" className="size-4" />
            Back to portfolio
          </Link>
        </div>
      </section>

      <section
        aria-labelledby="review-title"
        className="flex flex-col gap-4 rounded-md border border-line-subtle bg-surface-sunken p-6 lg:col-span-5"
      >
        <h3 id="review-title" className="font-mono text-label uppercase text-muted">
          {missed.length === 0 ? "Review" : `Bugs you missed · ${missed.length}`}
        </h3>
        {state.answers.length === 0 ? (
          <p className="text-sm text-muted">No answers this round — give it another go.</p>
        ) : missed.length === 0 ? (
          <p className="text-sm">Flawless run. Every bug squashed.</p>
        ) : (
          <ul className="flex max-h-96 flex-col gap-3 overflow-y-auto pr-1">
            {missed.map((a, i) => {
              const q = getQuestion(a.questionId);
              if (!q) return null;
              return (
                <li key={`${a.questionId}-${i}`} className="flex flex-col gap-1.5 rounded-sm border border-line-subtle bg-surface p-3">
                  <span className="font-mono text-label uppercase text-accent">{q.language}</span>
                  <p className="text-sm font-semibold">{q.prompt}</p>
                  <p className="text-xs leading-relaxed text-muted">{renderInlineCode(q.explanation)}</p>
                </li>
              );
            })}
          </ul>
        )}
      </section>
    </div>
  );
}

/* ============================================================================
   Helpers
   ========================================================================== */

/** Renders `backtick` segments as inline code. */
function renderInlineCode(text: string) {
  return text.split(/(`[^`]+`)/g).map((part, i) =>
    part.startsWith("`") && part.endsWith("`") ? (
      <code key={i} className="rounded-sm bg-surface-sunken px-1 py-px font-mono text-[0.85em]">
        {part.slice(1, -1)}
      </code>
    ) : (
      part
    ),
  );
}
