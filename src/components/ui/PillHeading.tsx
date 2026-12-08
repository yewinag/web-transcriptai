import type { ReactNode } from "react";

export type PillTone = "coral" | "purple" | "green" | "mint" | "pink" | "yellow";

const toneClasses: Record<PillTone, string> = {
  coral: "bg-pill-coral text-foreground",
  purple: "bg-pill-purple text-foreground",
  green: "bg-pill-green text-white",
  mint: "bg-pill-mint text-foreground",
  pink: "bg-pill-pink text-foreground",
  yellow: "bg-pill-yellow text-foreground",
};

interface PillHeadingProps {
  tone: PillTone;
  children: ReactNode;
  /** Heading level; sections on the homepage use h2. */
  as?: "h2" | "h3";
  id?: string;
}

/** Colored rounded pill used as a section header (DESIGN.md §1, §2.D–E). */
export function PillHeading({ tone, children, as: Tag = "h2", id }: PillHeadingProps) {
  return (
    <Tag
      id={id}
      className={`inline-block rounded-pill px-5 py-2 text-lg font-bold leading-snug sm:text-xl ${toneClasses[tone]}`}
    >
      {children}
    </Tag>
  );
}
