/**
 * A small parser for the legal documents in src/content/legal. It understands only the
 * Markdown those files use: headings, paragraphs, bullet and numbered lists, tables and
 * horizontal rules. Inline formatting is handled by the renderer.
 */

export type LegalBlock =
  | { type: "heading"; level: 1 | 2 | 3; text: string; id: string }
  | { type: "paragraph"; text: string }
  | { type: "list"; ordered: boolean; items: string[] }
  | { type: "table"; header: string[]; rows: string[][] }
  | { type: "rule" };

/** Turns a heading into an anchor id, for example "2. Summary" becomes "2-summary". */
export function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-");
}

const HEADING = /^(#{1,3})\s+(.*)$/;
const BULLET = /^-\s+(.*)$/;
const NUMBERED = /^\d+\.\s+(.*)$/;
const TABLE_DIVIDER = /^:?-{2,}:?$/;

function splitRow(line: string): string[] {
  return line
    .replace(/^\|/, "")
    .replace(/\|$/, "")
    .split("|")
    .map((cell) => cell.trim());
}

/** A line that starts a block of its own, so a paragraph must stop before it. */
function startsBlock(line: string): boolean {
  return (
    line === "---" ||
    HEADING.test(line) ||
    line.startsWith("|") ||
    BULLET.test(line) ||
    NUMBERED.test(line)
  );
}

export function parseLegalMarkdown(source: string): LegalBlock[] {
  const lines = source.replace(/\r\n/g, "\n").split("\n").map((line) => line.trim());
  const blocks: LegalBlock[] = [];
  let i = 0;

  while (i < lines.length) {
    const line = lines[i];

    if (!line) {
      i += 1;
      continue;
    }

    if (line === "---") {
      blocks.push({ type: "rule" });
      i += 1;
      continue;
    }

    const heading = HEADING.exec(line);
    if (heading) {
      const level = heading[1].length as 1 | 2 | 3;
      const text = heading[2];
      blocks.push({ type: "heading", level, text, id: slugify(text) });
      i += 1;
      continue;
    }

    if (line.startsWith("|")) {
      const rows: string[][] = [];
      while (i < lines.length && lines[i].startsWith("|")) {
        rows.push(splitRow(lines[i]));
        i += 1;
      }
      // The second row is the Markdown divider (|---|---|), not content.
      const [header, divider, ...body] = rows;
      const isTable = divider?.every((cell) => TABLE_DIVIDER.test(cell));
      if (header && isTable) {
        blocks.push({ type: "table", header, rows: body });
      } else {
        blocks.push({ type: "table", header: [], rows });
      }
      continue;
    }

    const bullet = BULLET.exec(line);
    const numbered = NUMBERED.exec(line);
    if (bullet || numbered) {
      const pattern = bullet ? BULLET : NUMBERED;
      const items: string[] = [];
      while (i < lines.length) {
        const match = pattern.exec(lines[i]);
        if (!match) break;
        items.push(match[1]);
        i += 1;
      }
      blocks.push({ type: "list", ordered: !bullet, items });
      continue;
    }

    // A paragraph runs until a blank line or the start of another block.
    const parts: string[] = [];
    while (i < lines.length && lines[i] && !startsBlock(lines[i])) {
      parts.push(lines[i]);
      i += 1;
    }
    blocks.push({ type: "paragraph", text: parts.join(" ") });
  }

  return blocks;
}
