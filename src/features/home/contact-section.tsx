import { Section } from "@/components/layout/section";
import { ButtonLink } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";
import { Heading, Label, Text } from "@/components/ui/typography";
import { profile } from "@/content/portfolio";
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
        <div className="grid gap-8 rounded-md border-[1.5px] border-line bg-surface p-6 shadow-hard md:grid-cols-12 md:items-end sm:p-10">
          <div className="flex flex-col gap-4 md:col-span-7">
            <Label tone="accent">{profile.availability.label}</Label>
            <Heading as="h3" size="display-md">
              Have a role, product, or hard engineering problem in mind?
            </Heading>
            <Text tone="muted" className="max-w-prose">
              Reach out directly via email or any of the verified channels
              below. I respond promptly to engineering roles, select freelance
              builds, and open-source collaborations.
            </Text>
          </div>

          <div className="flex flex-wrap gap-3 md:col-span-5 md:justify-end">
            {profile.email && (
              <>
                <ButtonLink href={`mailto:${profile.email}`} variant="accent">
                  Email me
                </ButtonLink>
                <CopyEmailButton email={profile.email} />
              </>
            )}
            {profile.socials.map((social) => (
              <ButtonLink
                key={social.href}
                href={social.href}
                external
                variant={profile.email ? "secondary" : "primary"}
              >
                {social.label}
              </ButtonLink>
            ))}
          </div>
        </div>
      </Reveal>
    </Section>
  );
}
