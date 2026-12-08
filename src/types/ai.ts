/** Types for the backend `POST /ai` route (nodejs-service). */

export const AI_TYPES = ["summary", "key_insights", "clean_transcript", "structured_notes"] as const;
export type AiType = (typeof AI_TYPES)[number];

export type AiContent =
  | { type: "summary"; content: { text: string } }
  | { type: "key_insights"; content: { items: { text: string; startMs: number }[] } }
  | { type: "clean_transcript"; content: { paragraphs: { text: string; startMs: number }[] } }
  | {
      type: "structured_notes";
      content: { sections: { heading: string; startMs: number; points: string[] }[] };
    };

export type AiResult = AiContent & { videoId: string; language: string };
