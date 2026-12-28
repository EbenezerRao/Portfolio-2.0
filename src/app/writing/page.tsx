import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

import { Container } from "@/components/layout/container";
import { WritingSection } from "@/features/writing/writing-section";

export const metadata: Metadata = {
  title: "Writing & Insights",
  description:
    "Beyond the Code — Thoughts, Ideas & Stories on software architecture, mobile engineering, open-source communities, and AI workflows.",
};

export default function WritingPage() {
  return (
    <Container as="main" className="pb-16 pt-8">
      <Link
        href="/"
        className="inline-flex items-center gap-2 font-mono text-label uppercase text-muted transition-colors hover:text-foreground"
      >
        <ArrowLeft aria-hidden="true" className="size-3.5" />
        Back to portfolio
      </Link>
      <WritingSection showAllLink={false} />
    </Container>
  );
}
