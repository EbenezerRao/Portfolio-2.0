"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

import { cn } from "@/lib/cn";
import type { NavItem } from "@/types/portfolio";

type NavLinksProps = {
  items: readonly NavItem[];
};

function getAnchorId(href: string): string | null {
  const hashIndex = href.indexOf("#");
  return hashIndex >= 0 ? href.slice(hashIndex + 1) : null;
}

/**
 * Client-side desktop navigation links with IntersectionObserver scroll-spy
 * on the homepage. Initializes with no active section during SSR so initial
 * hydration is always identical.
 */
export function NavLinks({ items }: NavLinksProps) {
  const pathname = usePathname();
  const [activeId, setActiveId] = useState<string | null>(null);

  useEffect(() => {
    if (pathname !== "/") return;

    const ids = items
      .map((item) => getAnchorId(item.href))
      .filter((id): id is string => Boolean(id));

    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort(
            (a, b) =>
              a.boundingClientRect.top - b.boundingClientRect.top,
          );

        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: "-25% 0px -55% 0px",
        threshold: 0,
      },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [items, pathname]);

  return (
    <nav aria-label="Primary navigation" className="hidden md:block">
      <ul className="flex items-center gap-7">
        {items.map((item) => {
          const anchorId = getAnchorId(item.href);
          const isRouteActive =
            (!anchorId && pathname === item.href) ||
            (item.href === "/arcade" &&
              (pathname.startsWith("/arcade") || pathname === "/play")) ||
            (anchorId === "writing" && pathname.startsWith("/writing")) ||
            (anchorId === "work" && pathname.startsWith("/projects"));
          const isAnchorActive =
            pathname === "/" && Boolean(anchorId) && activeId === anchorId;
          const isActive = isRouteActive || isAnchorActive;

          return (
            <li key={item.href}>
              <Link
                href={item.href}
                aria-current={
                  isRouteActive ? "page" : isAnchorActive ? "location" : undefined
                }
                onClick={() => {
                  if (anchorId) setActiveId(anchorId);
                }}
                className={cn(
                  "relative py-1 font-mono text-label uppercase transition-colors duration-150",
                  item.href === "/arcade" && !isActive && "text-accent hover:text-foreground",
                  isActive
                    ? "text-foreground"
                    : item.href !== "/arcade" && "text-muted hover:text-foreground",
                )}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={cn(
                    "absolute inset-x-0 -bottom-1 h-[2px] bg-accent transition-transform duration-200 ease-out-expo origin-left",
                    isActive ? "scale-x-100" : "scale-x-0",
                  )}
                />
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
