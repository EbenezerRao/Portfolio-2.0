"use client";

import { useEffect, useState } from "react";
import { Check, Share2 } from "lucide-react";

import { Button } from "@/components/ui/button";

export function ShareArticleButton({ title }: { title: string }) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const t = window.setTimeout(() => setCopied(false), 2200);
    return () => window.clearTimeout(t);
  }, [copied]);

  async function handleShare() {
    const url = window.location.href;
    if (navigator.share) {
      try {
        await navigator.share({ title, url });
        return;
      } catch {
        // User cancelled or share failed — fall back to clipboard
      }
    }

    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
    } catch {
      // Clipboard unavailable
    }
  }

  return (
    <Button
      size="sm"
      variant="secondary"
      onClick={handleShare}
      aria-live="polite"
    >
      {copied ? (
        <>
          <Check aria-hidden="true" className="size-3.5 text-success" />
          <span>Link copied</span>
        </>
      ) : (
        <>
          <Share2 aria-hidden="true" className="size-3.5" />
          <span>Share article</span>
        </>
      )}
    </Button>
  );
}
