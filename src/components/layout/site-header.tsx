import Link from "next/link";

import { Container } from "@/components/layout/container";
import { MobileNav } from "@/components/layout/mobile-nav";
import { ButtonLink } from "@/components/ui/button";
import { primaryNav } from "@/config/navigation";
import { siteConfig } from "@/config/site";

/**
 * Sticky editorial site header.
 *
 * Server Component — interactive mobile toggle is isolated in `MobileNav`.
 */
export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b-2 border-line bg-background">
      <Container className="relative flex h-16 items-center justify-between gap-6 sm:h-20">
        <Link
          href="/"
          className="group inline-flex items-center gap-3 focus-visible:outline-offset-4"
        >
          <span
            aria-hidden="true"
            className="grid size-9 place-items-center border-2 border-line bg-foreground font-mono text-label font-semibold text-background transition-colors duration-200 ease-out-expo group-hover:bg-accent group-hover:text-accent-foreground"
          >
            ER
          </span>
          <span className="flex flex-col gap-0.5">
            <span className="font-sans text-sm font-semibold leading-none tracking-tight text-foreground">
              {siteConfig.name}
            </span>
            <span className="font-mono text-[0.6875rem] uppercase leading-none tracking-[0.08em] text-muted">
              {siteConfig.role}
            </span>
          </span>
        </Link>

        <nav aria-label="Primary navigation" className="hidden md:block">
          <ul className="flex items-center gap-8">
            {primaryNav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="font-mono text-label uppercase text-muted transition-colors duration-150 hover:text-foreground"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-3">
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
