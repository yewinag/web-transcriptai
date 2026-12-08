"use client";

import { Check, Copy } from "lucide-react";
import { useEffect, useState } from "react";
import { copyToClipboard } from "@/lib/clipboard";

const FEEDBACK_MS = 2000;

interface CopyIconButtonProps {
  text: string;
  /** Accessible name, e.g. "Copy Summary". */
  label: string;
}

/** Icon-only copy button. Shows a check mark for two seconds after a successful copy. */
export function CopyIconButton({ text, label }: CopyIconButtonProps) {
  const [state, setState] = useState<"idle" | "copied" | "failed">("idle");

  useEffect(() => {
    if (state === "idle") return;
    const timer = window.setTimeout(() => setState("idle"), FEEDBACK_MS);
    return () => window.clearTimeout(timer);
  }, [state]);

  const handleCopy = async () => {
    const copied = await copyToClipboard(text);
    setState(copied ? "copied" : "failed");
  };

  const name = state === "copied" ? "Copied" : state === "failed" ? "Copy failed" : label;

  return (
    <button
      type="button"
      onClick={handleCopy}
      aria-label={name}
      title={name}
      className="grid size-8 shrink-0 place-items-center rounded-input text-muted hover:bg-black/5 hover:text-foreground focus-visible:outline-2 focus-visible:outline-accent"
    >
      {state === "copied" ? (
        <Check aria-hidden className="size-4 text-brand-strong" />
      ) : (
        <Copy aria-hidden className="size-4" />
      )}
    </button>
  );
}
