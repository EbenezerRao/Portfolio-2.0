"use client";

import { useCallback, useRef, useSyncExternalStore } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Moon, Sun } from "lucide-react";

const STORAGE_KEY = "portfolio-theme";
const CHANGE_EVENT = "portfolio-theme-change";
const REVEAL_DURATION_MS = 540;
const FALLBACK_CROSSFADE_MS = 450;

type Theme = "light" | "dark";

type ViewTransitionLike = {
  ready: Promise<void>;
  finished: Promise<void>;
};

type DocumentWithViewTransition = Document & {
  startViewTransition?: (updateCallback: () => void) => ViewTransitionLike;
};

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
    window.removeEventListener("change", onChange);
    mq.removeEventListener("change", onChange);
  };
}

function commitTheme(next: Theme) {
  document.documentElement.dataset.theme = next;
  try {
    window.localStorage.setItem(STORAGE_KEY, next);
  } catch {
    // Ignore storage errors in restricted contexts
  }
  window.dispatchEvent(new Event(CHANGE_EVENT));
}

/**
 * Global light/dark theme toggle hooked directly into `:root[data-theme]`.
 *
 * Uses a GPU-composited circular View Transition reveal originating from the
 * toggle button's center, with a synchronized crossfade fallback for browsers
 * without View Transitions and an instant swap when reduced motion is preferred.
 */
export function ThemeToggle() {
  const theme = useSyncExternalStore<Theme | null>(
    subscribe,
    getActiveTheme,
    () => null,
  );
  const prefersReducedMotion = useReducedMotion();
  const buttonRef = useRef<HTMLButtonElement>(null);
  const transitionSeqRef = useRef(0);
  const fallbackTimerRef = useRef<number | null>(null);

  const toggle = useCallback(() => {
    const next: Theme = getActiveTheme() === "dark" ? "light" : "dark";
    const reduced =
      prefersReducedMotion ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reduced) {
      commitTheme(next);
      return;
    }

    const doc = document as DocumentWithViewTransition;
    const seq = ++transitionSeqRef.current;

    if (typeof doc.startViewTransition === "function") {
      const rect = buttonRef.current?.getBoundingClientRect();
      const x = rect ? rect.left + rect.width / 2 : window.innerWidth - 32;
      const y = rect ? rect.top + rect.height / 2 : 32;
      const endRadius = Math.hypot(
        Math.max(x, window.innerWidth - x),
        Math.max(y, window.innerHeight - y),
      );

      document.documentElement.classList.add("theme-transitioning");

      try {
        const transition = doc.startViewTransition(() => {
          commitTheme(next);
        });

        transition.ready
          .then(() => {
            document.documentElement.animate(
              {
                clipPath: [
                  `circle(0px at ${x}px ${y}px)`,
                  `circle(${endRadius}px at ${x}px ${y}px)`,
                ],
              },
              {
                duration: REVEAL_DURATION_MS,
                easing: "cubic-bezier(0.22, 1, 0.36, 1)",
                pseudoElement: "::view-transition-new(root)",
              },
            );
          })
          .catch(() => {
            // Transition skipped (e.g. rapid repeated clicks) — theme already committed
          });

        transition.finished
          .catch(() => {})
          .finally(() => {
            if (transitionSeqRef.current === seq) {
              document.documentElement.classList.remove("theme-transitioning");
            }
          });
      } catch {
        document.documentElement.classList.remove("theme-transitioning");
        commitTheme(next);
      }
      return;
    }

    // Fallback: coordinated crossfade for browsers without View Transitions API
    if (fallbackTimerRef.current !== null) {
      window.clearTimeout(fallbackTimerRef.current);
    }
    document.documentElement.classList.add("theme-crossfade");
    commitTheme(next);
    fallbackTimerRef.current = window.setTimeout(() => {
      document.documentElement.classList.remove("theme-crossfade");
      fallbackTimerRef.current = null;
    }, FALLBACK_CROSSFADE_MS);
  }, [prefersReducedMotion]);

  const isDark = theme === "dark";

  return (
    <button
      ref={buttonRef}
      type="button"
      onClick={toggle}
      aria-pressed={theme === null ? undefined : isDark}
      aria-label={
        theme === null
          ? "Toggle color theme"
          : isDark
            ? "Switch to light mode"
            : "Switch to dark mode"
      }
      title={isDark ? "Switch to light mode" : "Switch to dark mode"}
      className="group relative inline-flex size-9 items-center justify-center overflow-hidden rounded-sm border-[1.5px] border-line bg-surface text-foreground shadow-hard-sm transition-[translate,box-shadow,border-color,color] duration-200 ease-out-expo hover:-translate-y-0.5 hover:border-accent hover:text-accent hover:shadow-hard active:translate-0.5 active:shadow-none"
    >
      {theme === null ? (
        <span aria-hidden="true" className="size-4" />
      ) : (
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={theme}
            initial={
              prefersReducedMotion
                ? false
                : { opacity: 0, rotate: -65, scale: 0.7 }
            }
            animate={{ opacity: 1, rotate: 0, scale: 1 }}
            exit={
              prefersReducedMotion
                ? undefined
                : { opacity: 0, rotate: 65, scale: 0.7 }
            }
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="grid place-items-center"
          >
            {isDark ? (
              <Sun aria-hidden="true" className="size-4" />
            ) : (
              <Moon aria-hidden="true" className="size-4" />
            )}
          </motion.span>
        </AnimatePresence>
      )}
    </button>
  );
}
