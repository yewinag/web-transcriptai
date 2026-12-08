import type { AiResult } from "@/types/ai";

/**
 * Plain-text version of an AI result, for copying. Timestamps are left out so
 * the text pastes cleanly into notes.
 */
export function resultToText(result: AiResult): string {
  switch (result.type) {
    case "summary":
      return result.content.text;
    case "key_insights":
      return result.content.items.map((item) => `- ${item.text}`).join("\n");
    case "clean_transcript":
      return result.content.paragraphs.map((paragraph) => paragraph.text).join("\n\n");
    case "structured_notes":
      return result.content.sections
        .map((section) => [section.heading, ...section.points.map((point) => `- ${point}`)].join("\n"))
        .join("\n\n");
  }
}
