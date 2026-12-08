"use client";

import { formatTimestamp } from "@/lib/format";
import { seekPlayer } from "@/lib/player";
import type { AiResult } from "@/types/ai";

function Timestamp({ startMs }: { startMs: number }) {
  return (
    <button
      type="button"
      onClick={() => seekPlayer(startMs)}
      className="shrink-0 rounded-input px-1 font-mono text-sm font-normal text-muted underline hover:bg-black/5 focus-visible:outline-2 focus-visible:outline-accent"
    >
      {formatTimestamp(startMs)}
    </button>
  );
}

function Body({ result }: { result: AiResult }) {
  switch (result.type) {
    case "summary":
      return <p>{result.content.text}</p>;
    case "key_insights":
      return (
        <ul className="flex flex-col gap-3">
          {result.content.items.map((item, index) => (
            <li key={index} className="flex items-baseline gap-2">
              <Timestamp startMs={item.startMs} />
              <span>{item.text}</span>
            </li>
          ))}
        </ul>
      );
    case "clean_transcript":
      return (
        <div className="flex flex-col gap-3">
          {result.content.paragraphs.map((paragraph, index) => (
            <p key={index}>
              <Timestamp startMs={paragraph.startMs} /> {paragraph.text}
            </p>
          ))}
        </div>
      );
    case "structured_notes":
      return (
        <div className="flex flex-col gap-4">
          {result.content.sections.map((section, index) => (
            <section key={index} className="flex flex-col gap-1.5">
              <h4 className="flex items-baseline gap-2 font-bold">
                <Timestamp startMs={section.startMs} />
                {section.heading}
              </h4>
              <ul className="flex list-disc flex-col gap-1 pl-5">
                {section.points.map((point, pointIndex) => (
                  <li key={pointIndex}>{point}</li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      );
  }
}

/** The answer of one AI feature. Timestamps move the video player. */
export function AiResultView({ result }: { result: AiResult }) {
  return (
    <div
      lang={result.language}
      className="max-h-[32rem] overflow-y-auto text-[15px] leading-[1.6] text-foreground"
    >
      <Body result={result} />
    </div>
  );
}
