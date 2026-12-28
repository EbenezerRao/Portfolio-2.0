import { Section } from "@/components/layout/section";
import { Reveal } from "@/components/ui/reveal";
import { Heading, Label, Text } from "@/components/ui/typography";
import { capabilities } from "@/content/portfolio";

export function CapabilitiesSection() {
  return (
    <Section
      id="capabilities"
      index="02"
      label="Capabilities"
      title="How I build"
      description="Core technologies and engineering practices I rely on across frontend architecture, backend services, and delivery."
    >
      <Reveal>
        <div className="grid overflow-hidden rounded-md border border-line-subtle bg-surface md:grid-cols-3 md:divide-x md:divide-line-subtle">
          {capabilities.map((group, idx) => (
            <article
              key={group.id}
              className="flex flex-col justify-between gap-8 border-b border-line-subtle p-6 transition-colors duration-200 hover:bg-surface-sunken/50 last:border-b-0 md:border-b-0 sm:p-8"
            >
              <div className="flex flex-col gap-4">
                <Label tone="accent">0{idx + 1}</Label>
                <Heading as="h3" size="heading">
                  {group.title}
                </Heading>
                <Text size="sm" tone="muted">
                  {group.description}
                </Text>
              </div>

              <ul
                className="flex flex-wrap gap-2 border-t border-line-subtle pt-5"
                aria-label={`${group.title} tools`}
              >
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="border border-line-subtle bg-surface-sunken px-2.5 py-1 font-mono text-label text-foreground"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </Reveal>
    </Section>
  );
}
