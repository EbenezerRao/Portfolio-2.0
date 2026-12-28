import type { HTMLAttributes, ReactNode } from "react";

import { Heading, Label, Text } from "@/components/ui/typography";
import { cn } from "@/lib/cn";

type SectionProps = Omit<HTMLAttributes<HTMLElement>, "id" | "title"> & {
  /** Anchor id (e.g. `projects`). Also used to label the section for a11y. */
  id: string;
  /** Visible section title, rendered as the section's `h2`. */
  title: ReactNode;
  /** Optional ordinal shown in the rule line, e.g. `"01"`. */
  index?: string;
  /** Optional mono label shown in the rule line, e.g. `"Selected work"`. */
  label?: string;
  /** Optional supporting copy under the title. */
  description?: ReactNode;
};

/**
 * Editorial page section: a structural rule line (index + label), a display
 * title, optional description, then content. Layout width is handled by the
 * parent `Container`, not here.
 */
export function Section({
  id,
  title,
  index,
  label,
  description,
  className,
  children,
  ...props
}: SectionProps) {
  const titleId = `${id}-title`;
  const hasRule = Boolean(index || label);

  return (
    <section
      id={id}
      aria-labelledby={titleId}
      className={cn("flex scroll-mt-24 flex-col gap-10 py-14 sm:py-20", className)}
      {...props}
    >
      <header className="flex flex-col gap-5">
        {hasRule && (
          <div className="flex items-center gap-3 border-b border-line-subtle pb-3">
            {index && (
              <Label tone="accent" aria-hidden="true">
                {index}
              </Label>
            )}
            <span aria-hidden="true" className="h-px w-4 bg-line-subtle" />
            {label && <Label tone="muted">{label}</Label>}
          </div>
        )}
        <Heading id={titleId} as="h2" size="display-md">
          {title}
        </Heading>
        {description && (
          <Text size="lead" tone="muted" className="max-w-prose">
            {description}
          </Text>
        )}
      </header>
      {children}
    </section>
  );
}
