import { ArrowDownRight, ArrowUpRight } from "lucide-react";

import { ButtonLink } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";
import { Heading, Label, Text } from "@/components/ui/typography";
import { profile } from "@/content/portfolio";
import { HeroWorkbench } from "@/features/home/hero-workbench";

export function HeroSection() {
  const github = profile.socials.find((s) => s.label === "GitHub");

  return (
    <section
      aria-labelledby="hero-title"
      className="relative border-b border-line-subtle py-12 sm:py-16 lg:py-20"
    >
      <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
        <div className="flex flex-col gap-6 lg:col-span-7">
          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-2 rounded-sm border border-line-subtle bg-surface px-3 py-1.5">
              <span aria-hidden="true" className="size-2 rounded-full bg-accent" />
              <Label tone="default">{profile.availability.label}</Label>
            </span>
          </div>

          <Heading id="hero-title" as="h1" size="display-xl">
            Mobile &amp; backend{" "}
            <em className="italic text-accent">architectures</em> that scale.
          </Heading>

          <Text size="lead" tone="muted" className="max-w-prose">
            {profile.summary}
          </Text>

          <div className="flex flex-wrap items-center gap-3.5 pt-2">
            <ButtonLink href="/#work" variant="primary">
              Explore My Work
              <ArrowDownRight aria-hidden="true" className="size-4" />
            </ButtonLink>
            {github && (
              <ButtonLink href={github.href} external variant="secondary">
                View GitHub
                <ArrowUpRight aria-hidden="true" className="sr-only" />
              </ButtonLink>
            )}
            <ButtonLink href="/#contact" variant="accent">
              Get In Touch
            </ButtonLink>
          </div>
        </div>

        <Reveal delay={0.08} className="lg:col-span-5">
          <HeroWorkbench
            location={profile.location}
            githubHref={github?.href}
            githubHandle={github?.handle}
          />
        </Reveal>
      </div>
    </section>
  );
}
