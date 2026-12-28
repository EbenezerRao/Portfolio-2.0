import { ArrowDownRight } from "lucide-react";

import { ButtonLink } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";
import { Heading, Label, Text } from "@/components/ui/typography";
import { profile } from "@/content/portfolio";

const metrics = [
  { value: "3+", label: "Years" },
  { value: "10+", label: "Shipped" },
  { value: "2", label: "Communities" },
] as const;

export function HeroSection() {
  const github = profile.socials.find((s) => s.label === "GitHub");

  return (
    <section
      aria-labelledby="hero-title"
      className="border-b border-line-subtle py-12 sm:py-16 lg:py-20"
    >
      <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
        <div className="flex flex-col gap-6 lg:col-span-8">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <span className="inline-flex items-center gap-2 rounded-sm border border-line-subtle bg-surface px-3 py-1.5">
              <span aria-hidden="true" className="size-2 rounded-full bg-accent" />
              <Label tone="default">{profile.availability.label}</Label>
            </span>
          </div>

          <Heading id="hero-title" as="h1" size="display-xl">
            {profile.headline}
          </Heading>

          <Text size="lead" tone="muted" className="max-w-prose">
            {profile.summary}
          </Text>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            <ButtonLink href="/#work" variant="primary">
              Selected work
              <ArrowDownRight aria-hidden="true" className="size-4" />
            </ButtonLink>
            <ButtonLink href="/#contact" variant="secondary">
              Start a conversation
            </ButtonLink>
          </div>
        </div>

        <Reveal delay={0.08} className="lg:col-span-4">
          <aside
            aria-label="Engineer profile summary"
            className="flex flex-col divide-y divide-line-subtle overflow-hidden rounded-md border-[1.5px] border-line bg-surface shadow-hard"
          >
            <div className="flex items-center justify-between bg-surface-sunken px-5 py-3">
              <Label tone="default">Spec · 00</Label>
              <Label tone="accent">Portfolio 2.0</Label>
            </div>

            <dl className="flex flex-col divide-y divide-line-subtle">
              <div className="flex flex-col gap-1.5 px-5 py-3.5">
                <dt>
                  <Label>Role</Label>
                </dt>
                <dd className="font-sans text-sm font-medium text-foreground">
                  {profile.role}
                </dd>
              </div>

              <div className="flex flex-col gap-1.5 px-5 py-3.5">
                <dt>
                  <Label>Base</Label>
                </dt>
                <dd className="font-sans text-sm font-medium text-foreground">
                  {profile.location}
                </dd>
              </div>

              {github && (
                <div className="flex flex-col gap-1.5 px-5 py-3.5">
                  <dt>
                    <Label>Code</Label>
                  </dt>
                  <dd>
                    <a
                      href={github.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-mono text-sm text-foreground underline decoration-line-subtle underline-offset-4 transition-colors hover:text-accent hover:decoration-accent"
                    >
                      {github.handle}
                      <span className="sr-only"> (opens in a new tab)</span>
                    </a>
                  </dd>
                </div>
              )}
            </dl>

            <dl className="grid grid-cols-3 divide-x divide-line-subtle bg-surface-sunken">
              {metrics.map((m) => (
                <div key={m.label} className="flex flex-col gap-1 px-3 py-3 text-center">
                  <dd className="font-mono text-base font-semibold text-foreground">
                    {m.value}
                  </dd>
                  <dt className="font-mono text-[0.625rem] uppercase tracking-[0.08em] text-muted">
                    {m.label}
                  </dt>
                </div>
              ))}
            </dl>
          </aside>
        </Reveal>
      </div>
    </section>
  );
}
