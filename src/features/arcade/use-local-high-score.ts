import { useCallback, useSyncExternalStore } from "react";

function readScore(storageKey: string): number {
  try {
    const raw = window.localStorage.getItem(storageKey);
    const value = raw === null ? 0 : Number.parseInt(raw, 10);
    return Number.isFinite(value) && value > 0 ? value : 0;
  } catch {
    return 0;
  }
}

/**
 * Hydration-safe persistent localStorage high-score hook shared across Arcade
 * games. Server snapshot returns `null`; client syncs across tabs and views.
 */
export function useLocalHighScore(storageKey: string) {
  const eventName = `${storageKey}:change`;

  const subscribe = useCallback(
    (onChange: () => void) => {
      window.addEventListener("storage", onChange);
      window.addEventListener(eventName, onChange);
      return () => {
        window.removeEventListener("storage", onChange);
        window.removeEventListener(eventName, onChange);
      };
    },
    [eventName],
  );

  const getSnapshot = useCallback(() => readScore(storageKey), [storageKey]);

  const highScore = useSyncExternalStore<number | null>(
    subscribe,
    getSnapshot,
    () => null,
  );

  const saveHighScore = useCallback(
    (score: number) => {
      try {
        if (score > readScore(storageKey)) {
          window.localStorage.setItem(storageKey, String(score));
          window.dispatchEvent(new Event(eventName));
        }
      } catch {
        // Ignore storage failures in restricted contexts
      }
    },
    [storageKey, eventName],
  );

  return { highScore, saveHighScore };
}
