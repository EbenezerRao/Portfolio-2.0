"use client";

import Link from "next/link";
import { useEffect, useId, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Menu, X } from "lucide-react";

import { ButtonLink } from "@/components/ui/button";
import type { NavItem } from "@/types/portfolio";

type MobileNavProps = {
  items: readonly NavItem[];
};

const EASE_OUT_EXPO = [0.16, 1, 0.3, 1] as const;

/**
 * Client-side mobile navigation drawer with Escape-key and backdrop dismissal.
 * Kept isolated so `SiteHeader` stays a Server Component.
 */
export function MobileNav({ items }: MobileNavProps) {
  const [open, setOpen] = useState(false);
  const menuId = useId();
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <div className="md:hidden">
      <button
        type="button"
        aria-expanded={open}
        aria-controls={menuId}
        aria-label={open ? "Close navigation menu" : "Open navigation menu"}
        onClick={() => setOpen((prev) => !prev)}
        className="inline-flex size-10 items-center justify-center rounded-sm border-[1.5px] border-line bg-surface text-foreground shadow-hard-sm transition-[translate,box-shadow] duration-200 ease-out-expo hover:-translate-y-0.5 hover:shadow-hard active:translate-0.5 active:shadow-none"
      >
        {open ? (
          <X aria-hidden="true" className="size-5" />
        ) : (
          <Menu aria-hidden="true" className="size-5" />
        )}
      </button>

      <AnimatePresence>
        {open && (
          <>
            <motion.div
              aria-hidden="true"
              initial={prefersReducedMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={prefersReducedMotion ? undefined : { opacity: 0 }}
              transition={{ duration: 0.18 }}
              onClick={() => setOpen(false)}
              className="fixed inset-x-0 bottom-0 top-16 z-40 bg-foreground/20 backdrop-blur-[1px] sm:top-20"
            />
            <motion.nav
              id={menuId}
              aria-label="Mobile navigation"
              initial={prefersReducedMotion ? false : { opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReducedMotion ? undefined : { opacity: 0, y: -8 }}
              transition={{ duration: 0.22, ease: EASE_OUT_EXPO }}
              className="absolute inset-x-0 top-full z-50 border-b border-line bg-background px-5 pb-6 pt-3 shadow-hard sm:px-8"
            >
              <ul className="flex flex-col divide-y divide-line-subtle">
                {items.map((item, idx) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      onClick={() => setOpen(false)}
                      className="flex items-baseline justify-between py-4 font-mono text-label uppercase text-foreground transition-colors hover:text-accent"
                    >
                      <span>{item.label}</span>
                      <span className="text-muted" aria-hidden="true">
                        0{idx + 1}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
              <div className="pt-4 sm:hidden">
                <ButtonLink
                  href="/#contact"
                  variant="accent"
                  size="sm"
                  onClick={() => setOpen(false)}
                  className="w-full"
                >
                  Get in touch
                </ButtonLink>
              </div>
            </motion.nav>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
