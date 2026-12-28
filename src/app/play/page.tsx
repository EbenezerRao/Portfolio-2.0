import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

import { Container } from "@/components/layout/container";
import { BugBlitz } from "@/features/arcade/bug-blitz/bug-blitz";

export const metadata: Metadata = {
  title: "Developer Arcade — Bug Blitz",
  description:
    "Bug Blitz: a 45-second debugging challenge. Spot real bugs in JavaScript, TypeScript, React, Python and SQL snippets.",
};

export default function PlayPage() {
  return (
    <Container as="main" className="flex flex-col gap-8 py-10 sm:py-14">
      <Link
        href="/arcade"
        className="inline-flex w-fit items-center gap-2 font-mono text-label uppercase text-muted transition-colors hover:text-foreground"
      >
        <ArrowLeft aria-hidden="true" className="size-3.5" />
        Back to Arcade
      </Link>
      <header className="flex flex-col gap-3">
        <p className="font-mono text-label uppercase text-accent">Developer Arcade</p>
        <h1 className="font-display text-display-lg">
          Can you spot the <em className="italic">bug</em>?
        </h1>
        <p className="max-w-prose text-lead text-muted">
          A 45-second debugging sprint built from bugs that routinely slip
          into real codebases. Answer fast, build a combo, and beat your high
          score.
        </p>
      </header>
      <BugBlitz />
    </Container>
  );
}
