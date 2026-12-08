import { readFile } from "node:fs/promises";
import path from "node:path";

/** Reads a legal document from src/content/legal. Static content, so the result is cached. */
export async function loadLegalSource(file: "privacy-policy.md" | "terms-of-service.md"): Promise<string> {
  "use cache";
  return readFile(path.join(process.cwd(), "src/content/legal", file), "utf8");
}

/** Team-only paragraphs in the source documents that a visitor should not see. */
export const INTERNAL_PARAGRAPH = /^(Written for:|\*\*Related documents:\*\*)/;
