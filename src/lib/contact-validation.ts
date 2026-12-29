/**
 * Shared validation for the Portfolio 2.0 contact form (used on both client
 * and server so validation rules stay identical).
 */

export interface ContactPayload {
  name: string;
  email: string;
  subject?: string;
  message: string;
  /** Non-autofillable honeypot anti-spam field — must remain empty. */
  hp_ref_token?: string;
}

export type ContactFieldErrors = Partial<
  Record<"name" | "email" | "subject" | "message", string>
>;

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateContactPayload(input: Partial<ContactPayload>): {
  valid: boolean;
  data: {
    name: string;
    email: string;
    subject: string;
    message: string;
    honeypotTriggered: boolean;
  };
  errors: ContactFieldErrors;
} {
  const name = typeof input.name === "string" ? input.name.trim() : "";
  const email = typeof input.email === "string" ? input.email.trim() : "";
  const rawSubject =
    typeof input.subject === "string" ? input.subject.trim() : "";
  const message = typeof input.message === "string" ? input.message.trim() : "";
  const hpToken =
    typeof input.hp_ref_token === "string" ? input.hp_ref_token.trim() : "";

  const errors: ContactFieldErrors = {};

  if (name.length < 2) {
    errors.name = "Please enter your name (at least 2 characters).";
  } else if (name.length > 100) {
    errors.name = "Name must be 100 characters or fewer.";
  }

  if (!email) {
    errors.email = "Please enter your email address.";
  } else if (email.length > 254 || !EMAIL_REGEX.test(email)) {
    errors.email = "Please enter a valid email address.";
  }

  if (rawSubject.length > 140) {
    errors.subject = "Subject must be 140 characters or fewer.";
  }

  if (message.length < 10) {
    errors.message = "Please write a brief message (at least 10 characters).";
  } else if (message.length > 3000) {
    errors.message = "Message must be 3,000 characters or fewer.";
  }

  const subject = rawSubject || `Portfolio Inquiry — ${name || "Visitor"}`;

  return {
    valid: Object.keys(errors).length === 0,
    data: {
      name,
      email,
      subject,
      message,
      honeypotTriggered: hpToken.length > 0,
    },
    errors,
  };
}
