"use client";

import { useEffect, useState } from "react";
import { Check, Copy } from "lucide-react";

import { Button } from "@/components/ui/button";

type CopyEmailButtonProps = {
  email: string;
};

/**
 * One-click clipboard copy for visitors who do not use a desktop mail client.
 */
export function CopyEmailButton({ email }: CopyEmailButtonProps) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const timer = window.setTimeout(() => setCopied(false), 2200);
    return () => window.clearTimeout(timer);
  }, [copied]);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
    } catch {
      // Fallback: let the adjacent mailto link handle environments without clipboard API
    }
  }

  return (
    <Button
      variant="secondary"
      onClick={handleCopy}
      aria-live="polite"
      aria-label={copied ? "Email address copied" : `Copy ${email}`}
    >
      {copied ? (
        <>
          <Check aria-hidden="true" className="size-4 text-accent" />
          <span>Copied</span>
        </>
      ) : (
        <>
          <Copy aria-hidden="true" className="size-4" />
          <span>Copy email</span>
        </>
      )}
    </Button>
  );
}
