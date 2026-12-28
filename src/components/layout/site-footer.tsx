import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { Container } from "@/components/layout/container";
import { Label, Text } from "@/components/ui/typography";
import { primaryNav } from "@/config/navigation";
import { siteConfig } from "@/config/site";
import { profile } from "@/content/portfolio";

/**
 * Structural editorial footer.
 *
 * Uses a static copyright year rather than `new Date()` so the layout stays
 * 100% static under Next.js Cache Components.
 */
export function SiteFooter() {
  return (
    <footer className="mt-auto border-t border-line-subtle bg-surface-sunken">
      <Container className="flex flex-col gap-12 py-12 sm:py-16">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="flex flex-col gap-3 md:col-span-6">
            <Label tone="accent">Colophon</Label>
            <p className="font-display text-heading text-foreground">
              {siteConfig.name}
            </p>
            <Text size="sm" tone="muted" className="max-w-prose">
              Built with Next.js, TypeScript, and Tailwind CSS. Designed for
              clarity, speed, and accessibility.
            </Text>
          </div>

          <nav
            aria-label="Footer navigation"
            className="flex flex-col gap-3 md:col-span-3"
          >
            <Label>Navigation</Label>
            <ul className="flex flex-col gap-2.5">
              {primaryNav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="font-mono text-label uppercase text-foreground transition-colors hover:text-accent"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex flex-col gap-3 md:col-span-3">
            <Label>Elsewhere</Label>
            <ul className="flex flex-col gap-2.5">
              {profile.socials.map((social) => (
                <li key={social.href}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-mono text-label uppercase text-foreground transition-colors hover:text-accent"
                  >
                    <span>{social.label}</span>
                    <ArrowUpRight aria-hidden="true" className="size-3.5" />
                    <span className="sr-only">(opens in a new tab)</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="flex flex-col justify-between gap-4 border-t border-line-subtle pt-6 sm:flex-row sm:items-center">
          <Label>© 2026 {siteConfig.name}. All rights reserved.</Label>
          <a
            href="#top"
            className="self-start font-mono text-label uppercase text-muted transition-colors hover:text-foreground sm:self-auto"
          >
            Back to top ↑
          </a>
        </div>
      </Container>
    </footer>
  );
}
