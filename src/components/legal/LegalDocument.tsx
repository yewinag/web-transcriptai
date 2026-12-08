import Link from "next/link";
import type { ReactNode } from "react";
import type { LucideIcon } from "lucide-react";
import { PageHeader } from "@/components/ui/PageHeader";
import { INTERNAL_PARAGRAPH } from "@/lib/legal-content";
import { parseLegalMarkdown, type LegalBlock } from "@/lib/legal-markdown";

interface LegalDocumentProps {
  icon: LucideIcon;
  title: string;
  /** The Markdown source of the document, from src/content/legal. */
  source: string;
}

/**
 * Links between the two documents become site routes. Other relative links (to repo
 * files) are shown as plain text, because the visitor cannot open them.
 */
const DOCUMENT_ROUTES: Record<string, string> = {
  "privacy-policy.md": "/privacy",
  "terms-of-service.md": "/terms",
};

/**
 * One inline token: a link, bold text, code, or a placeholder in square brackets
 * (such as [DATE]) that still needs a value before publication.
 */
const INLINE = /\[([^\]]+)\]\(([^)]+)\)|\*\*([^*]+)\*\*|`([^`]+)`|\[([A-Z][^\]]*)\]/g;

function renderInline(text: string): ReactNode[] {
  const nodes: ReactNode[] = [];
  let last = 0;
  let key = 0;
  for (const match of text.matchAll(INLINE)) {
    const index = match.index ?? 0;
    if (index > last) nodes.push(text.slice(last, index));
    key += 1;
    const [whole, linkText, href, bold, code, placeholder] = match;
    if (linkText !== undefined && href !== undefined) {
      const route = DOCUMENT_ROUTES[href];
      if (route) {
        nodes.push(
          <Link key={key} href={route} className="underline underline-offset-4 hover:text-brand-strong">
            {linkText}
          </Link>,
        );
      } else if (/^https?:\/\//.test(href)) {
        nodes.push(
          <a
            key={key}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="underline underline-offset-4 hover:text-brand-strong"
          >
            {linkText}
          </a>,
        );
      } else {
        nodes.push(linkText);
      }
    } else if (bold !== undefined) {
      nodes.push(<strong key={key} className="font-semibold text-navy">{bold}</strong>);
    } else if (code !== undefined) {
      nodes.push(
        <code key={key} className="rounded bg-cream px-1.5 py-0.5 font-mono text-[0.9em]">
          {code}
        </code>,
      );
    } else if (placeholder !== undefined) {
      nodes.push(
        <span key={key} className="rounded bg-tint-yellow px-1.5 py-0.5 text-sm font-medium text-navy">
          [{placeholder}]
        </span>,
      );
    } else {
      nodes.push(whole);
    }
    last = index + whole.length;
  }
  if (last < text.length) nodes.push(text.slice(last));
  return nodes;
}

function renderBlock(block: LegalBlock, index: number): ReactNode {
  switch (block.type) {
    case "heading":
      // The page title comes from PageHeader, so the document's own H1 is not repeated.
      if (block.level === 1) return null;
      if (block.level === 2) {
        return (
          <h2 key={index} id={block.id} className="scroll-mt-24 pt-8 text-xl font-bold tracking-tight first:pt-0">
            {renderInline(block.text)}
          </h2>
        );
      }
      return (
        <h3 key={index} id={block.id} className="scroll-mt-24 pt-4 text-base font-bold">
          {renderInline(block.text)}
        </h3>
      );
    case "paragraph":
      return (
        <p key={index} className="leading-relaxed text-foreground">
          {renderInline(block.text)}
        </p>
      );
    case "list": {
      const ListTag = block.ordered ? "ol" : "ul";
      return (
        <ListTag
          key={index}
          className={`flex flex-col gap-2 pl-6 leading-relaxed ${block.ordered ? "list-decimal" : "list-disc"} marker:text-muted`}
        >
          {block.items.map((item, itemIndex) => (
            <li key={itemIndex}>{renderInline(item)}</li>
          ))}
        </ListTag>
      );
    }
    case "table":
      return (
        <div key={index} className="overflow-x-auto rounded-input border border-border">
          <table className="w-full min-w-md border-collapse text-left text-sm">
            {block.header.length > 0 && (
              <thead className="bg-cream">
                <tr>
                  {block.header.map((cell, cellIndex) => (
                    <th key={cellIndex} className="border-b border-border px-4 py-2.5 font-semibold text-navy">
                      {renderInline(cell)}
                    </th>
                  ))}
                </tr>
              </thead>
            )}
            <tbody>
              {block.rows.map((row, rowIndex) => (
                <tr key={rowIndex} className="odd:bg-white even:bg-background/60">
                  {row.map((cell, cellIndex) => (
                    <td key={cellIndex} className="border-t border-border px-4 py-2.5 align-top leading-relaxed">
                      {renderInline(cell)}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    case "rule":
      return <hr key={index} className="border-border" />;
  }
}

/**
 * A legal page: the cream banner used on the account pages, then the document. On
 * wide screens a short "On this page" list of sections stays beside the text.
 */
export function LegalDocument({ icon, title, source }: LegalDocumentProps) {
  // Team notes at the top and bottom of the source files are not shown to visitors.
  const blocks = parseLegalMarkdown(source).filter(
    (block) => !(block.type === "paragraph" && INTERNAL_PARAGRAPH.test(block.text)),
  );
  const sections = blocks.filter(
    (block): block is Extract<LegalBlock, { type: "heading" }> =>
      block.type === "heading" && block.level === 2,
  );

  return (
    <main className="flex-1 px-4 py-10 sm:px-6">
      <div className="mx-auto flex w-full max-w-workspace flex-col gap-6">
        <PageHeader
          icon={icon}
          title={title}
          description="Please read this before you use TranscriptAI."
        />

        <div className="grid gap-6 lg:grid-cols-[16rem_1fr]">
          <nav aria-label="On this page" className="lg:sticky lg:top-24 lg:self-start">
            <p className="mb-2 px-1 text-xs font-semibold tracking-wide text-muted uppercase">On this page</p>
            <ol className="flex flex-col gap-0.5 text-sm">
              {sections.map((section) => (
                <li key={section.id}>
                  <a
                    href={`#${section.id}`}
                    className="block rounded-input px-3 py-1.5 text-muted hover:bg-cream hover:text-navy focus-visible:outline-2 focus-visible:outline-accent"
                  >
                    {section.text.replace(/^\d+\.\s*/, "")}
                  </a>
                </li>
              ))}
            </ol>
          </nav>

          <article className="flex flex-col gap-4 rounded-card border border-border bg-white p-6 text-base sm:p-8">
            {blocks.map(renderBlock)}
          </article>
        </div>
      </div>
    </main>
  );
}
