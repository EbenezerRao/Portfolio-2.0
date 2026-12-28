"use client";

import { useCallback, useSyncExternalStore } from "react";
import { Moon, Sun } from "lucide-react";

const STORAGE_KEY = "portfolio-theme";
const CHANGE_EVENT = "portfolio-theme-change";

type Theme = "light" | "dark";

function getActiveTheme(): Theme {
  const attr = document.documentElement.dataset.theme;
  if (attr === "light" || attr === "dark") return attr;
  return window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
}

function subscribe(onChange: () => void) {
  const mq = window.matchMedia("(prefers-color-scheme: dark)");
  window.addEventListener("storage", onChange);
  window.addEventListener(CHANGE_EVENT, onChange);
  mq.addEventListener("change", onChange);
  return () => {
    window.removeEventListener("storage", onChange);
    window.removeEventListener(CHANGE_EVENT, onChange);
    mq.removeEventListener("change", onChange);
  };
}

/**
 * Global light/dark theme toggle hooked directly into the `:root[data-theme]`
 * design-token layer. Uses `useSyncExternalStore` so SSR and hydration never
 * mismatch and theme preference persists across navigation.
 */
export function ThemeToggle() {
  const theme = useSyncExternalStore<Theme | null>(
    subscribe,
    getActiveTheme,
    () => null,
  );

  const toggle = useCallback(() => {
    const next: Theme = getActiveTheme() === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Ignore storage errors in restricted contexts
    }
    window.dispatchEvent(new Event(CHANGE_EVENT));
  }, []);

  const isDark = theme === "dark";

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={
        theme === null
          ? "Toggle color theme"
          : isDark
            ? "Switch to light mode"
            : "Switch to dark mode"
      }
      title={isDark ? "Switch to light mode" : "Switch to dark mode"}
      className="inline-flex size-9 items-center justify-center rounded-sm border-[1.5px] border-line bg-surface text-foreground shadow-hard-sm transition-[translate,box-shadow,background-color,color] duration-200 ease-out-expo hover:-translate-y-0.5 hover:text-accent hover:shadow-hard active:translate-0.5 active:shadow-none"
    >
      {theme === null ? (
        <span aria-hidden="true" className="size-4" />
      ) : isDark ? (
        <Sun aria-hidden="true" className="size-4" />
      ) : (
        <Moon aria-hidden="true" className="size-4" />
      )}
    </button>
  );
}
