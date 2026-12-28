import { Section } from "@/components/layout/section";
import { Reveal } from "@/components/ui/reveal";
import { Heading, Label, Text } from "@/components/ui/typography";
import { experience } from "@/content/portfolio";

export function ExperienceSection() {
  return (
    <Section
      id="experience"
      index="03"
      label="Experience"
      title="Track record"
      description="Roles, technical ownership, and environments where I have shipped and maintained software."
    >
      <Reveal>
        <ol className="flex flex-col divide-y divide-line-subtle border-y border-line-subtle">
          {experience.map((item) => (
            <li
              key={item.id}
              className="grid gap-6 rounded-sm px-2 py-8 transition-colors duration-200 hover:bg-surface/60 md:grid-cols-12 md:gap-8 sm:px-4 sm:py-10"
            >
              <div className="flex flex-col gap-1.5 md:col-span-4">
                <Label tone="accent">{item.period}</Label>
                <p className="font-sans text-base font-semibold text-foreground">
                  {item.organization}
                </p>
                {item.location && <Label>{item.location}</Label>}
              </div>

              <div className="flex flex-col gap-4 md:col-span-8">
                <Heading as="h3" size="heading">
                  {item.role}
                </Heading>
                <Text tone="muted" className="max-w-prose">
                  {item.summary}
                </Text>

                {item.highlights.length > 0 && (
                  <ul className="flex flex-col gap-2 pt-1">
                    {item.highlights.map((highlight) => (
                      <li
                        key={highlight}
                        className="flex gap-2.5 text-sm text-foreground"
                      >
                        <span
                          aria-hidden="true"
                          className="mt-2 size-1.5 shrink-0 bg-line"
                        />
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                )}

                <ul
                  className="flex flex-wrap gap-2 pt-2"
                  aria-label="Technologies used"
                >
                  {item.stack.map((tech) => (
                    <li
                      key={tech}
                      className="border border-line-subtle bg-surface px-2.5 py-1 font-mono text-label text-foreground"
                    >
                      {tech}
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ol>
      </Reveal>
    </Section>
  );
}
