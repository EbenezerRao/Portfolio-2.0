/**
 * Pure Snake game engine — completely decoupled from React UI.
 */

export const GRID_SIZE = 16;
export const BASE_TICK_MS = 145;
export const MIN_TICK_MS = 68;
export const SPEED_STEP_MS = 4;

export type Direction = "UP" | "DOWN" | "LEFT" | "RIGHT";

export interface Point {
  x: number;
  y: number;
}

export type SnakeStatus = "idle" | "playing" | "paused" | "over";

export interface SnakeState {
  status: SnakeStatus;
  snake: Point[];
  direction: Direction;
  /** Buffered turns (up to 2) so rapid key presses never cause accidental 180° crashes. */
  queue: Direction[];
  food: Point;
  score: number;
  previousBest: number;
}

const OPPOSITE: Record<Direction, Direction> = {
  UP: "DOWN",
  DOWN: "UP",
  LEFT: "RIGHT",
  RIGHT: "LEFT",
};

const DELTA: Record<Direction, Point> = {
  UP: { x: 0, y: -1 },
  DOWN: { x: 0, y: 1 },
  LEFT: { x: -1, y: 0 },
  RIGHT: { x: 1, y: 0 },
};

export function pointKey(p: Point): string {
  return `${p.x},${p.y}`;
}

export function isOpposite(a: Direction, b: Direction): boolean {
  return OPPOSITE[a] === b;
}

export function spawnFood(snake: readonly Point[], random: () => number): Point {
  const occupied = new Set(snake.map(pointKey));
  const free: Point[] = [];

  for (let y = 0; y < GRID_SIZE; y++) {
    for (let x = 0; x < GRID_SIZE; x++) {
      if (!occupied.has(`${x},${y}`)) {
        free.push({ x, y });
      }
    }
  }

  if (free.length === 0) return { x: -1, y: -1 };
  return free[Math.floor(random() * free.length)];
}

export function tickDurationMs(score: number): number {
  return Math.max(MIN_TICK_MS, BASE_TICK_MS - score * SPEED_STEP_MS);
}

export function speedLevel(score: number): number {
  return Math.min(10, 1 + Math.floor(score / 3));
}

export function createInitialSnakeState(
  previousBest = 0,
  random: () => number = () => 0.5,
): SnakeState {
  const startSnake: Point[] = [
    { x: 6, y: 8 },
    { x: 5, y: 8 },
    { x: 4, y: 8 },
  ];
  return {
    status: "idle",
    snake: startSnake,
    direction: "RIGHT",
    queue: [],
    food: spawnFood(startSnake, random),
    score: 0,
    previousBest,
  };
}

export function queueDirection(state: SnakeState, next: Direction): SnakeState {
  if (state.status !== "playing") return state;
  const lastPlanned = state.queue.at(-1) ?? state.direction;
  if (next === lastPlanned || isOpposite(lastPlanned, next)) return state;
  if (state.queue.length >= 2) return state;
  return { ...state, queue: [...state.queue, next] };
}

export interface StepResult {
  state: SnakeState;
  ate: boolean;
  crashed: boolean;
}

export function stepSnake(state: SnakeState, random: () => number): StepResult {
  if (state.status !== "playing") {
    return { state, ate: false, crashed: false };
  }

  const [nextDir, ...restQueue] = state.queue;
  const direction = nextDir ?? state.direction;
  const delta = DELTA[direction];
  const head = state.snake[0];
  const nextHead: Point = { x: head.x + delta.x, y: head.y + delta.y };

  // Wall collision
  if (
    nextHead.x < 0 ||
    nextHead.x >= GRID_SIZE ||
    nextHead.y < 0 ||
    nextHead.y >= GRID_SIZE
  ) {
    return {
      state: { ...state, status: "over", direction, queue: [] },
      ate: false,
      crashed: true,
    };
  }

  const willEat = nextHead.x === state.food.x && nextHead.y === state.food.y;
  const bodyToCheck = willEat ? state.snake : state.snake.slice(0, -1);

  // Self collision
  if (bodyToCheck.some((seg) => seg.x === nextHead.x && seg.y === nextHead.y)) {
    return {
      state: { ...state, status: "over", direction, queue: [] },
      ate: false,
      crashed: true,
    };
  }

  const nextSnake = willEat
    ? [nextHead, ...state.snake]
    : [nextHead, ...state.snake.slice(0, -1)];

  if (willEat) {
    const nextFood = spawnFood(nextSnake, random);
    const won = nextFood.x === -1;
    return {
      state: {
        ...state,
        status: won ? "over" : "playing",
        snake: nextSnake,
        direction,
        queue: restQueue,
        food: nextFood,
        score: state.score + 1,
      },
      ate: true,
      crashed: false,
    };
  }

  return {
    state: {
      ...state,
      snake: nextSnake,
      direction,
      queue: restQueue,
    },
    ate: false,
    crashed: false,
  };
}
