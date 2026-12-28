/**
 * Pure 2048 game engine — 4×4 board with tile IDs for smooth animations,
 * exact merge rules, win detection, continue-after-2048 mode, and game-over check.
 */

export const BOARD_SIZE = 4;

export type MoveDirection = "UP" | "DOWN" | "LEFT" | "RIGHT";

export interface Tile {
  id: number;
  value: number;
  merged?: boolean;
  isNew?: boolean;
}

export type Cell = Tile | null;
export type Board = Cell[][];

export interface Game2048State {
  board: Board;
  score: number;
  highestTile: number;
  nextTileId: number;
  won: boolean;
  continueAfterWin: boolean;
  gameOver: boolean;
  previousBest: number;
}

function createEmptyBoard(): Board {
  return Array.from({ length: BOARD_SIZE }, () =>
    Array.from({ length: BOARD_SIZE }, () => null),
  );
}

function cloneBoard(board: Board): Board {
  return board.map((row) =>
    row.map((cell) =>
      cell ? { id: cell.id, value: cell.value, merged: false, isNew: false } : null,
    ),
  );
}

function spawnRandomTile(
  board: Board,
  nextId: number,
  random: () => number,
): { board: Board; nextId: number } {
  const empty: { r: number; c: number }[] = [];
  for (let r = 0; r < BOARD_SIZE; r++) {
    for (let c = 0; c < BOARD_SIZE; c++) {
      if (!board[r][c]) empty.push({ r, c });
    }
  }
  if (empty.length === 0) return { board, nextId };

  const spot = empty[Math.floor(random() * empty.length)];
  const value = random() < 0.9 ? 2 : 4;
  const next = board.map((row) => [...row]);
  next[spot.r][spot.c] = { id: nextId, value, isNew: true };
  return { board: next, nextId: nextId + 1 };
}

export function getHighestTile(board: Board): number {
  let max = 0;
  for (let r = 0; r < BOARD_SIZE; r++) {
    for (let c = 0; c < BOARD_SIZE; c++) {
      const v = board[r][c]?.value ?? 0;
      if (v > max) max = v;
    }
  }
  return max;
}

export function hasValidMoves(board: Board): boolean {
  for (let r = 0; r < BOARD_SIZE; r++) {
    for (let c = 0; c < BOARD_SIZE; c++) {
      const cell = board[r][c];
      if (!cell) return true;
      if (c + 1 < BOARD_SIZE && board[r][c + 1]?.value === cell.value) return true;
      if (r + 1 < BOARD_SIZE && board[r + 1][c]?.value === cell.value) return true;
    }
  }
  return false;
}

export function createInitial2048State(
  previousBest = 0,
  random: () => number = Math.random,
): Game2048State {
  let board = createEmptyBoard();
  let nextId = 1;
  ({ board, nextId } = spawnRandomTile(board, nextId, random));
  ({ board, nextId } = spawnRandomTile(board, nextId, random));

  return {
    board,
    score: 0,
    highestTile: getHighestTile(board),
    nextTileId: nextId,
    won: false,
    continueAfterWin: false,
    gameOver: false,
    previousBest,
  };
}

/** Slides a single line toward index 0, merging adjacent equal tiles at most once. */
function slideLine(
  line: Cell[],
  nextId: number,
): { line: Cell[]; points: number; moved: boolean; nextId: number } {
  const nonEmpty = line.filter((c): c is Tile => c !== null);
  const result: Cell[] = [];
  let points = 0;
  let idCursor = nextId;

  for (let i = 0; i < nonEmpty.length; i++) {
    const current = nonEmpty[i];
    const next = nonEmpty[i + 1];
    if (next && current.value === next.value) {
      const mergedVal = current.value * 2;
      result.push({ id: idCursor++, value: mergedVal, merged: true });
      points += mergedVal;
      i++; // skip consumed partner
    } else {
      result.push({ id: current.id, value: current.value });
    }
  }

  while (result.length < BOARD_SIZE) result.push(null);

  const moved = result.some(
    (cell, idx) =>
      cell?.id !== line[idx]?.id || cell?.value !== line[idx]?.value,
  );

  return { line: result, points, moved, nextId: idCursor };
}

export function move2048(
  state: Game2048State,
  direction: MoveDirection,
  random: () => number = Math.random,
): Game2048State {
  if (state.gameOver || (state.won && !state.continueAfterWin)) return state;

  const board = cloneBoard(state.board);
  let moved = false;
  let gained = 0;
  let nextId = state.nextTileId;

  if (direction === "LEFT" || direction === "RIGHT") {
    for (let r = 0; r < BOARD_SIZE; r++) {
      const raw =
        direction === "LEFT" ? board[r] : [...board[r]].reverse();
      const res = slideLine(raw, nextId);
      nextId = res.nextId;
      gained += res.points;
      if (res.moved) moved = true;
      board[r] = direction === "LEFT" ? res.line : res.line.reverse();
    }
  } else {
    for (let c = 0; c < BOARD_SIZE; c++) {
      const col = Array.from({ length: BOARD_SIZE }, (_, r) => board[r][c]);
      const raw = direction === "UP" ? col : [...col].reverse();
      const res = slideLine(raw, nextId);
      nextId = res.nextId;
      gained += res.points;
      if (res.moved) moved = true;
      const finalCol = direction === "UP" ? res.line : res.line.reverse();
      for (let r = 0; r < BOARD_SIZE; r++) {
        board[r][c] = finalCol[r];
      }
    }
  }

  if (!moved) return state;

  const spawned = spawnRandomTile(board, nextId, random);
  const highestTile = getHighestTile(spawned.board);
  const won = state.won || highestTile >= 2048;
  const gameOver = !hasValidMoves(spawned.board);

  return {
    ...state,
    board: spawned.board,
    score: state.score + gained,
    highestTile,
    nextTileId: spawned.nextId,
    won,
    gameOver,
  };
}
