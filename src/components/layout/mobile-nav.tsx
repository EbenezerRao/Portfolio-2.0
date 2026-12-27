"use client";

import Link from "next/link";
import { useEffect, useId, useState } from "react";
import { Menu, X } from "lucide-react";

import type { NavItem } from "@/types/portfolio";

type MobileNavProps = {
  items: readonly NavItem[];
};

/**
 * Client-side mobile navigation drawer. Kept isolated so `SiteHeader` stays
 * a Server Component.
 */
export function MobileNav({ items }: MobileNavProps) {
  const [open, setOpen] = useState(false);
  const menuId = useId();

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
        className="inline-flex size-10 items-center justify-center border-2 border-line bg-surface text-foreground shadow-hard-sm transition-[translate,box-shadow] duration-200 ease-out-expo hover:translate-0.5 hover:shadow-none active:translate-[0.1875rem] active:shadow-none"
      >
        {open ? (
          <X aria-hidden="true" className="size-5" />
        ) : (
          <Menu aria-hidden="true" className="size-5" />
        )}
      </button>

      {open && (
        <nav
          id={menuId}
          aria-label="Mobile navigation"
          className="absolute inset-x-0 top-full z-50 border-b-2 border-line bg-background px-5 py-6 shadow-hard sm:px-8"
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
        </nav>
      )}
    </div>
  );
}
