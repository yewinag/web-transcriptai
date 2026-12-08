"use client";

import { createContext, useContext, useState, useTransition, type ReactNode } from "react";
import { translateTranscriptAction } from "@/lib/actions/transcript";
import type { TranscriptChoice, TranslationTarget } from "@/lib/transcript-languages";
import type { TranscriptSegment } from "@/types/transcript";

interface TranscriptLanguageValue {
  videoId: string;
  choice: TranscriptChoice;
  /** The segments in the chosen language. */
  shown: TranscriptSegment[];
  isTranslating: boolean;
  error: string | null;
  choose: (next: TranscriptChoice) => void;
}

const TranscriptLanguageContext = createContext<TranscriptLanguageValue | null>(null);

/**
 * Holds the transcript language for the whole result page: the transcript card
 * and the Output Language dropdown both read and change it. Translations are
 * requested once per language and then kept.
 */
export function TranscriptLanguageProvider({
  videoId,
  segments,
  children,
}: {
  videoId: string;
  /** The original (English) transcript. */
  segments: TranscriptSegment[];
  children: ReactNode;
}) {
  const [choice, setChoice] = useState<TranscriptChoice>("original");
  const [translations, setTranslations] = useState<
    Partial<Record<TranslationTarget, TranscriptSegment[]>>
  >({});
  const [error, setError] = useState<string | null>(null);
  const [isTranslating, startTranslating] = useTransition();

  const choose = (next: TranscriptChoice) => {
    setError(null);
    if (next === "original" || translations[next]) {
      setChoice(next);
      return;
    }
    startTranslating(async () => {
      const result = await translateTranscriptAction(videoId, next);
      if (result.ok) {
        setTranslations((previous) => ({ ...previous, [next]: result.segments }));
        setChoice(next);
      } else {
        setError(result.message);
      }
    });
  };

  const shown = choice === "original" ? segments : (translations[choice] ?? segments);

  return (
    <TranscriptLanguageContext.Provider
      value={{ videoId, choice, shown, isTranslating, error, choose }}
    >
      {children}
    </TranscriptLanguageContext.Provider>
  );
}

export function useTranscriptLanguage(): TranscriptLanguageValue {
  const value = useContext(TranscriptLanguageContext);
  if (!value) {
    throw new Error("useTranscriptLanguage must be used inside TranscriptLanguageProvider");
  }
  return value;
}
