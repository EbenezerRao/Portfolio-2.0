import { useCallback, useSyncExternalStore } from "react";

const STORAGE_KEY = "bug-blitz:high-score";
const CHANGE_EVENT = "bug-blitz:high-score-change";

function readHighScore(): number {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    const value = raw === null ? 0 : Number.parseInt(raw, 10);
    return Number.isFinite(value) && value > 0 ? value : 0;
  } catch {
    // Storage can be unavailable (private mode, disabled cookies).
    return 0;
  }
}

function subscribe(onChange: () => void) {
  window.addEventListener("storage", onChange);
  window.addEventListener(CHANGE_EVENT, onChange);
  return () => {
    window.removeEventListener("storage", onChange);
    window.removeEventListener(CHANGE_EVENT, onChange);
  };
}

/**
 * Persistent local high score backed by `localStorage`.
 * Uses `useSyncExternalStore` so the server render (`null`) and client
 * hydration never mismatch, and other tabs stay in sync.
 */
export function useHighScore() {
  const highScore = useSyncExternalStore<number | null>(
    subscribe,
    readHighScore,
    () => null,
  );

  const saveHighScore = useCallback((score: number) => {
    try {
      if (score > readHighScore()) {
        window.localStorage.setItem(STORAGE_KEY, String(score));
        window.dispatchEvent(new Event(CHANGE_EVENT));
      }
    } catch {
      // Ignore write failures; the game still works without persistence.
    }
  }, []);

  return { highScore, saveHighScore };
}
