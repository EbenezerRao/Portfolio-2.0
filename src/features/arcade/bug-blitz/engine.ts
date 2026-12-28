import { questions, type BugQuestion, type Difficulty } from "./questions";

/* ---- Tunables -------------------------------------------------------------- */

export const GAME_DURATION_MS = 45_000;
export const WRONG_ANSWER_PENALTY_MS = 3_000;

const BASE_POINTS: Record<Difficulty, number> = { 1: 100, 2: 150, 3: 200 };

/* ---- State ------------------------------------------------------------------ */

export type GameStatus = "idle" | "playing" | "over";

export interface AnswerRecord {
  questionId: string;
  choice: number;
  correct: boolean;
  points: number;
}

export interface GameState {
  status: GameStatus;
  timeLeftMs: number;
  score: number;
  streak: number;
  bestStreak: number;
  correctCount: number;
  answers: AnswerRecord[];
  currentId: string | null;
  /** Choice index once the current question is answered; `null` while unanswered. */
  selected: number | null;
  usedIds: string[];
  /** Best score stored before this run started (to detect a new record). */
  previousBest: number;
}

export type GameAction =
  | { type: "START"; firstId: string; previousBest: number }
  | { type: "TICK"; deltaMs: number }
  | { type: "ANSWER"; choice: number }
  | { type: "NEXT"; nextId: string }
  | { type: "RESET" };

export const initialState: GameState = {
  status: "idle",
  timeLeftMs: GAME_DURATION_MS,
  score: 0,
  streak: 0,
  bestStreak: 0,
  correctCount: 0,
  answers: [],
  currentId: null,
  selected: null,
  usedIds: [],
  previousBest: 0,
};

/* ---- Pure helpers ------------------------------------------------------------ */

const byId = new Map(questions.map((q) => [q.id, q]));

export function getQuestion(id: string | null): BugQuestion | null {
  return id ? (byId.get(id) ?? null) : null;
}

/** Difficulty tier unlocked by the number of correct answers so far. */
export function levelFor(correctCount: number): Difficulty {
  if (correctCount >= 8) return 3;
  if (correctCount >= 3) return 2;
  return 1;
}

/** Combo multiplier: +0.5× for every 3 consecutive correct answers, max 3×. */
export function comboMultiplier(streak: number): number {
  return Math.min(3, 1 + Math.floor(streak / 3) * 0.5);
}

export function accuracy(state: Pick<GameState, "answers" | "correctCount">): number {
  if (state.answers.length === 0) return 0;
  return Math.round((state.correctCount / state.answers.length) * 100);
}

/**
 * Picks an unused question at the requested difficulty, falling back to the
 * nearest tier, and recycling questions only once the bank is exhausted.
 * `random` is injected so this stays deterministic in tests and pure in
 * reducers (callers pass `Math.random` from event handlers / timers).
 */
export function pickQuestion(
  level: Difficulty,
  usedIds: readonly string[],
  random: () => number,
  excludeId?: string | null,
): string {
  const used = new Set(usedIds);
  const tiers: Difficulty[] =
    level === 1 ? [1, 2, 3] : level === 2 ? [2, 3, 1] : [3, 2, 1];

  for (const tier of tiers) {
    const pool = questions.filter((q) => q.difficulty === tier && !used.has(q.id));
    if (pool.length > 0) {
      return pool[Math.floor(random() * pool.length)].id;
    }
  }

  // Entire bank used: recycle the requested tier, avoiding an immediate repeat.
  const recycled = questions.filter(
    (q) => q.difficulty === level && q.id !== excludeId,
  );
  const pool = recycled.length > 0 ? recycled : questions;
  return pool[Math.floor(random() * pool.length)].id;
}

/* ---- Reducer ------------------------------------------------------------------ */

export function gameReducer(state: GameState, action: GameAction): GameState {
  switch (action.type) {
    case "START":
      return {
        ...initialState,
        status: "playing",
        currentId: action.firstId,
        usedIds: [action.firstId],
        previousBest: action.previousBest,
      };

    case "TICK": {
      if (state.status !== "playing" || state.selected !== null) return state;
      const timeLeftMs = Math.max(0, state.timeLeftMs - action.deltaMs);
      return timeLeftMs === 0
        ? { ...state, timeLeftMs, status: "over" }
        : { ...state, timeLeftMs };
    }

    case "ANSWER": {
      const question = getQuestion(state.currentId);
      if (state.status !== "playing" || state.selected !== null || !question) {
        return state;
      }

      const correct = action.choice === question.answer;
      const streak = correct ? state.streak + 1 : 0;
      const points = correct
        ? Math.round(BASE_POINTS[question.difficulty] * comboMultiplier(streak))
        : 0;

      return {
        ...state,
        selected: action.choice,
        score: state.score + points,
        streak,
        bestStreak: Math.max(state.bestStreak, streak),
        correctCount: state.correctCount + (correct ? 1 : 0),
        timeLeftMs: correct
          ? state.timeLeftMs
          : Math.max(0, state.timeLeftMs - WRONG_ANSWER_PENALTY_MS),
        answers: [
          ...state.answers,
          { questionId: question.id, choice: action.choice, correct, points },
        ],
      };
    }

    case "NEXT": {
      if (state.status !== "playing" || state.selected === null) return state;
      if (state.timeLeftMs <= 0) {
        return { ...state, status: "over", selected: null };
      }
      return {
        ...state,
        selected: null,
        currentId: action.nextId,
        usedIds: [...state.usedIds, action.nextId],
      };
    }

    case "RESET":
      return initialState;

    default:
      return state;
  }
}
