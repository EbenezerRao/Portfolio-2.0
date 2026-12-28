import { Section } from "@/components/layout/section";
import { ButtonLink } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";
import { Heading, Label, Text } from "@/components/ui/typography";
import { profile } from "@/content/portfolio";
import { ContactComposer } from "@/features/home/contact-composer";
import { CopyEmailButton } from "@/features/home/copy-email-button";

export function ContactSection() {
  return (
    <Section
      id="contact"
      index="04"
      label="Contact"
      title="Let’s build something"
    >
      <Reveal>
        <div className="grid gap-8 rounded-md border-[1.5px] border-line bg-surface p-6 shadow-hard lg:grid-cols-12 sm:p-10">
          <div className="flex flex-col justify-between gap-6 lg:col-span-6">
            <div className="flex flex-col gap-4">
              <Label tone="accent">{profile.availability.label}</Label>
              <Heading as="h3" size="display-md">
                Have a role, product, or hard engineering problem in mind?
              </Heading>
              <Text tone="muted" className="max-w-prose">
                Pick a topic on the right to draft a message immediately, copy
                my email, or reach out on any verified platform below.
              </Text>
            </div>

            <div className="flex flex-wrap gap-3">
              {profile.email && <CopyEmailButton email={profile.email} />}
              {profile.socials.map((social) => (
                <ButtonLink
                  key={social.href}
                  href={social.href}
                  external
                  variant="secondary"
                >
                  {social.label}
                </ButtonLink>
              ))}
            </div>
          </div>

          {profile.email && (
            <div className="lg:col-span-6">
              <ContactComposer email={profile.email} />
            </div>
          )}
        </div>
      </Reveal>
    </Section>
  );
}
