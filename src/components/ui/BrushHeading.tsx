import type { ReactNode } from "react";

export type BrushTone = "pink" | "purple" | "green" | "mint" | "coral" | "yellow";

/** Pastel fills for the hand-drawn heading strokes. Text stays dark for contrast. */
export const BRUSH_FILL: Record<BrushTone, string> = {
  pink: "#FCE7F3",
  purple: "#EDE9FE",
  green: "#DCFCE7",
  mint: "#CCFBF1",
  coral: "#FFE4E6",
  yellow: "#FEF9C3",
};

/** Irregular, slightly wobbly stroke in a 400 x 80 box. The SVG stretches with the text. */
export const BRUSH_PATH =
  "M 14 14 C 60 4 150 9 240 6 S 372 9 388 18 C 397 27 392 52 384 64 C 330 77 250 70 170 75 S 42 79 18 68 C 6 60 10 44 6 34 C 4 24 8 18 14 14 Z";

interface BrushHeadingProps {
  tone: BrushTone;
  children: ReactNode;
  id?: string;
}

/**
 * Section heading on a hand-drawn brush-stroke background (replaces the solid
 * pill). The stroke is decorative; the text is the heading. The stroke wipes in
 * on scroll through the `.brush-reveal` class (see globals.css).
 */
export function BrushHeading({ tone, children, id }: BrushHeadingProps) {
  return (
    <h2
      id={id}
      className="relative isolate inline-block px-6 py-3 text-xl leading-snug font-bold sm:text-2xl"
    >
      <svg
        aria-hidden
        viewBox="0 0 400 80"
        preserveAspectRatio="none"
        className="brush-reveal absolute inset-0 -z-10 size-full drop-shadow-sm"
      >
        <path d={BRUSH_PATH} fill={BRUSH_FILL[tone]} />
      </svg>
      {children}
    </h2>
  );
}

/** Inline highlight: a brush stroke behind a word or phrase (e.g. "AI Summary" in the hero). */
export function BrushHighlight({ tone, children }: { tone: BrushTone; children: ReactNode }) {
  return (
    <span className="relative isolate inline-block px-2 whitespace-nowrap">
      <svg
        aria-hidden
        viewBox="0 0 400 80"
        preserveAspectRatio="none"
        className="brush-reveal absolute inset-0 -z-10 size-full"
      >
        <path d={BRUSH_PATH} fill={BRUSH_FILL[tone]} />
      </svg>
      {children}
    </span>
  );
}
