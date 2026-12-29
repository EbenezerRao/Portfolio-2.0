import { Section } from "@/components/layout/section";
import { Reveal } from "@/components/ui/reveal";
import { profile } from "@/content/portfolio";
import { ContactExperience } from "@/features/home/contact-experience";

const FALLBACK_EMAIL = "work.ebenezerrao@gmail.com";

export function ContactSection() {
  const recipientEmail = profile.email ?? FALLBACK_EMAIL;

  return (
    <Section
      id="contact"
      index="06"
      label="Contact"
      title="Let’s build something"
      description="Have an opportunity, an idea, or a challenging engineering problem in mind? I’d love to hear about it."
    >
      <Reveal>
        <ContactExperience
          recipientEmail={recipientEmail}
          availabilityLabel={profile.availability.label}
          socials={profile.socials}
        />
      </Reveal>
    </Section>
  );
}
