/**
 * Transcript languages a visitor can choose on the result page. The original
 * transcript is English; Burmese is the translation the backend provides.
 */
export const TRANSLATION_TARGETS = ["my"] as const;
export type TranslationTarget = (typeof TRANSLATION_TARGETS)[number];

/** "original" shows the stored English transcript, without a request. */
export type TranscriptChoice = "original" | TranslationTarget;

export const TRANSCRIPT_CHOICES: { value: TranscriptChoice; label: string }[] = [
  { value: "original", label: "English" },
  { value: "my", label: "Burmese (မြန်မာ)" },
];

export function isTranslationTarget(value: unknown): value is TranslationTarget {
  return typeof value === "string" && (TRANSLATION_TARGETS as readonly string[]).includes(value);
}

/** Reads a choice from a form control's value. Null for anything unknown. */
export function parseChoice(value: string): TranscriptChoice | null {
  return TRANSCRIPT_CHOICES.some((option) => option.value === value)
    ? (value as TranscriptChoice)
    : null;
}
