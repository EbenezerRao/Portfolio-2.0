"use client";

import { useEffect, useState } from "react";
import { Check, Copy, Mail } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/typography";
import { cn } from "@/lib/cn";

const TOPICS = [
  {
    id: "role",
    label: "Full-time Role",
    subject: "Engineering role inquiry — Ebenezer Rao",
    starter:
      "Hi Ebenezer, we're hiring for a software engineering role and would love to connect about...",
  },
  {
    id: "freelance",
    label: "Freelance Build",
    subject: "Project collaboration — Ebenezer Rao",
    starter:
      "Hi Ebenezer, I have a mobile/backend product in mind and wanted to discuss scope and timeline...",
  },
  {
    id: "oss",
    label: "Open Source / Talk",
    subject: "Community / Open-source collaboration",
    starter:
      "Hi Ebenezer, reaching out regarding an open-source project / developer event...",
  },
] as const;

export function ContactComposer({ email }: { email: string }) {
  const [topicId, setTopicId] = useState<(typeof TOPICS)[number]["id"]>("role");
  const [message, setMessage] = useState<string>(TOPICS[0].starter);
  const [copied, setCopied] = useState(false);

  const topic = TOPICS.find((t) => t.id === topicId) ?? TOPICS[0];

  useEffect(() => {
    if (!copied) return;
    const t = window.setTimeout(() => setCopied(false), 2200);
    return () => window.clearTimeout(t);
  }, [copied]);

  function selectTopic(nextId: (typeof TOPICS)[number]["id"]) {
    setTopicId(nextId);
    const next = TOPICS.find((t) => t.id === nextId);
    if (next) setMessage(next.starter);
  }

  const mailtoHref = `mailto:${email}?subject=${encodeURIComponent(topic.subject)}&body=${encodeURIComponent(message)}`;

  async function copyDraft() {
    try {
      await navigator.clipboard.writeText(
        `To: ${email}\nSubject: ${topic.subject}\n\n${message}`,
      );
      setCopied(true);
    } catch {
      // Clipboard unavailable
    }
  }

  return (
    <div className="flex flex-col gap-4 rounded-sm border border-line-subtle bg-background p-5">
      <div className="flex flex-col gap-2">
        <Label>Quick draft topic</Label>
        <div className="flex flex-wrap gap-2" role="group" aria-label="Inquiry topic">
          {TOPICS.map((t) => (
            <button
              key={t.id}
              type="button"
              aria-pressed={t.id === topicId}
              onClick={() => selectTopic(t.id)}
              className={cn(
                "rounded-sm border px-2.5 py-1 font-mono text-label uppercase transition-colors",
                t.id === topicId
                  ? "border-line bg-foreground text-background"
                  : "border-line-subtle bg-surface text-muted hover:border-line hover:text-foreground",
              )}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="quick-contact-message" className="font-mono text-label uppercase text-muted">
          Message preview
        </label>
        <textarea
          id="quick-contact-message"
          rows={3}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className="w-full resize-none rounded-sm border border-line-subtle bg-surface p-3 text-sm text-foreground focus:border-line focus:outline-none"
        />
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <a
          href={mailtoHref}
          className="inline-flex h-10 items-center justify-center gap-2 rounded-sm border-[1.5px] border-line bg-accent px-4 font-mono text-label uppercase text-accent-foreground shadow-hard-sm transition-[translate,box-shadow] duration-200 hover:-translate-y-0.5 hover:shadow-hard active:translate-0.5 active:shadow-none"
        >
          <Mail aria-hidden="true" className="size-4" />
          Open in mail app
        </a>
        <Button size="sm" variant="secondary" onClick={copyDraft} aria-live="polite">
          {copied ? (
            <>
              <Check aria-hidden="true" className="size-3.5 text-success" />
              Copied draft
            </>
          ) : (
            <>
              <Copy aria-hidden="true" className="size-3.5" />
              Copy draft
            </>
          )}
        </Button>
      </div>
    </div>
  );
}
