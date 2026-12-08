"use client";

import { parseChoice, TRANSCRIPT_CHOICES } from "@/lib/transcript-languages";
import { useTranscriptLanguage } from "./TranscriptLanguage";

/**
 * The Output Language dropdown (DESIGN.md result page §D). Choosing a language
 * translates the transcript; the translation is fetched the first time.
 */
export function OutputLanguageSelect() {
  const { choice, choose, isTranslating } = useTranscriptLanguage();

  return (
    <select
      aria-label="Output language"
      value={choice}
      disabled={isTranslating}
      onChange={(event) => {
        const next = parseChoice(event.target.value);
        if (next) choose(next);
      }}
      className="rounded-input border border-border bg-white px-2 py-1.5 text-sm disabled:cursor-wait disabled:opacity-60"
    >
      {TRANSCRIPT_CHOICES.map((option) => (
        <option key={option.value} value={option.value}>
          {option.label}
        </option>
      ))}
    </select>
  );
}
