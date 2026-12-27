import { Container } from "@/components/layout/container";
import { ButtonLink } from "@/components/ui/button";
import { Heading, Label } from "@/components/ui/typography";

/**
 * TEMPORARY placeholder. The real homepage is intentionally out of scope for
 * the foundation milestones and will replace this file.
 */
export default function Home() {
  return (
    <Container
      as="main"
      className="flex min-h-[calc(100dvh-12rem)] flex-col justify-between gap-12 py-12 sm:py-16"
    >
      <Label>Portfolio 2.0 · Foundation build</Label>
      <Heading as="h1" size="display-xl">
        Under construction.
      </Heading>
      <ButtonLink href="/design-system" variant="secondary" className="self-start">
        View design system →
      </ButtonLink>
    </Container>
  );
}
