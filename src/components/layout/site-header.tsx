import Link from "next/link";

import { Container } from "@/components/layout/container";
import { MobileNav } from "@/components/layout/mobile-nav";
import { NavLinks } from "@/components/layout/nav-links";
import { ThemeToggle } from "@/components/layout/theme-toggle";
import { ButtonLink } from "@/components/ui/button";
import { primaryNav } from "@/config/navigation";
import { siteConfig } from "@/config/site";

/**
 * Sticky editorial site header.
 *
 * Server Component — scroll-spy (`NavLinks`) and drawer (`MobileNav`) are
 * isolated Client Components.
 */
export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-line-subtle bg-background/90 backdrop-blur-sm">
      <Container className="relative flex h-16 items-center justify-between gap-6 sm:h-20">
        <Link
          href="/"
          className="inline-flex items-center gap-3 focus-visible:outline-offset-4"
        >
          <span
            aria-hidden="true"
            className="grid size-9 place-items-center rounded-md bg-accent font-sans text-sm font-bold tracking-tight text-white"
          >
            ER
          </span>
          <span className="font-sans text-base font-semibold tracking-tight text-foreground">
            {siteConfig.name}
          </span>
        </Link>

        <NavLinks items={primaryNav} />

        <div className="flex items-center gap-3">
          <ThemeToggle />
          <ButtonLink
            href="/#contact"
            variant="accent"
            size="sm"
            className="hidden sm:inline-flex"
          >
            Get in touch
          </ButtonLink>
          <MobileNav items={primaryNav} />
        </div>
      </Container>
    </header>
  );
}
