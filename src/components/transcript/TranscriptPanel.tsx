"use client";

import {
  ArrowUp,
  Check,
  ChevronDown,
  Clock,
  Copy,
  Languages,
  Pin,
} from "lucide-react";
import { useState } from "react";
import { copyToClipboard } from "@/lib/clipboard";
import { formatTimestamp } from "@/lib/format";
import { PLAYER_ID, seekPlayer } from "@/lib/player";
import { Sparkle } from "@/components/ui/Sparkle";
import { useTranscriptLanguage } from "./TranscriptLanguage";

interface TranscriptPanelProps {
  videoId: string;
}

type CopyState = "idle" | "copied" | "failed";

const COPY_FEEDBACK_MS = 2000;

/**
 * Left column card: embedded player, transcript actions and transcript body
 * (DESIGN.md result page §C). Owns the interactive state: pin, timestamps, copy,
 * translation and seeking the player.
 */
export function TranscriptPanel({ videoId }: TranscriptPanelProps) {
  const [pinned, setPinned] = useState(false);
  const [showTimestamps, setShowTimestamps] = useState(false);
  const [copyState, setCopyState] = useState<CopyState>("idle");
  // Mobile only: the transcript starts as a short preview; desktop always shows its scrolling box.
  const [expanded, setExpanded] = useState(false);
  // The language is shared with the Output Language dropdown.
  const { choice, shown, choose, isTranslating, error } =
    useTranscriptLanguage();

  const playerSrc = `https://www.youtube.com/embed/${encodeURIComponent(videoId)}?enablejsapi=1`;

  const handleCopy = async () => {
    const copied = await copyToClipboard(shown.map((s) => s.text).join("\n"));
    setCopyState(copied ? "copied" : "failed");
    setTimeout(() => setCopyState("idle"), COPY_FEEDBACK_MS);
  };

  const copyLabel =
    copyState === "copied"
      ? "✓ Copied!"
      : copyState === "failed"
        ? "Copy failed"
        : "Copy";
  // One button: switches between the English transcript and its Burmese translation.
  const translateLabel = choice === "original" ? "Translate to Burmese" : "Translate to English";

  return (
    <section
      aria-label="Video and transcript"
      className="flex flex-col gap-4 rounded-card border border-border bg-white p-5"
    >
      <header className="flex items-center justify-between">
        <h2 className="flex items-center gap-2 text-lg font-bold">
          <Sparkle className="size-4" />
          Transcript
        </h2>
        <button
          type="button"
          aria-pressed={pinned}
          aria-label={pinned ? "Unpin video" : "Pin video"}
          onClick={() => setPinned((value) => !value)}
          className="rounded-input p-2 hover:bg-black/5 focus-visible:outline-2 focus-visible:outline-accent"
        >
          <Pin
            aria-hidden
            className={`size-5 ${pinned ? "fill-foreground" : ""}`}
          />
        </button>
      </header>

      {/* Pinned: the player stays visible while the transcript scrolls. */}
      <div
        className={`flex flex-col gap-4 ${pinned ? "sticky top-4 z-10 bg-white" : ""}`}
      >
        <div className="aspect-video w-full overflow-hidden rounded-box">
          <iframe
            id={PLAYER_ID}
            src={playerSrc}
            title="YouTube video player"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            className="size-full"
          />
        </div>

        <div className="grid grid-cols-[7fr_3fr] gap-2">
          <button
            type="button"
            onClick={handleCopy}
            className="flex h-11 items-center justify-center gap-2 rounded-input bg-emerald font-bold text-white shadow-sm transition-colors hover:bg-brand-strong focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-strong"
          >
            {copyState === "copied" ? (
              <Check aria-hidden className="size-4" />
            ) : (
              <Copy aria-hidden className="size-4" />
            )}
            {copyLabel}
          </button>
          <button
            type="button"
            aria-pressed={showTimestamps}
            onClick={() => setShowTimestamps((value) => !value)}
            className="flex h-11 items-center justify-center gap-1.5 rounded-input border border-border bg-cream px-2 text-sm font-medium text-foreground hover:bg-cream-light focus-visible:outline-2 focus-visible:outline-accent"
          >
            <Clock aria-hidden className="size-4 shrink-0" />
            {showTimestamps ? "Timestamp ON" : "Timestamp OFF"}
          </button>
        </div>

        <button
          type="button"
          onClick={() => choose(choice === "original" ? "my" : "original")}
          disabled={isTranslating}
          className="flex h-11 w-full items-center justify-center gap-2 rounded-input border border-border font-medium text-foreground hover:bg-cream-light focus-visible:outline-2 focus-visible:outline-accent disabled:cursor-wait disabled:opacity-60"
        >
          <Languages aria-hidden className="size-4" />
          {isTranslating ? "Translating..." : translateLabel}
        </button>

        {error && (
          <p role="alert" className="text-sm text-error">
            {error}
          </p>
        )}
      </div>

      {/*
        Desktop: the transcript scrolls inside its own box so the card stays about one screen tall.
        Mobile: a short preview, expanded by the toggle below (the page scrolls instead).
      */}
      <div
        role="region"
        aria-label="Transcript text"
        tabIndex={0}
        className={`rounded-box pr-2 focus-visible:outline-2 focus-visible:outline-accent md:max-h-[60dvh] md:overflow-y-auto md:overscroll-contain ${expanded ? "" : "max-h-44 overflow-hidden"}`}
      >
        <ol className="flex flex-col gap-3 text-[15px] leading-[1.6] text-foreground">
          {shown.map((segment, index) =>
            showTimestamps ? (
              <li key={`${segment.startMs}-${index}`}>
                <button
                  type="button"
                  onClick={() => seekPlayer(segment.startMs)}
                  className="flex w-full gap-3 rounded-input p-1 text-left hover:bg-black/5 focus-visible:outline-2 focus-visible:outline-accent"
                >
                  <span className="w-14 shrink-0 font-mono text-sm text-muted">
                    {formatTimestamp(segment.startMs)}
                  </span>
                  <span>{segment.text}</span>
                </button>
              </li>
            ) : (
              <li key={`${segment.startMs}-${index}`}>{segment.text}</li>
            ),
          )}
        </ol>
      </div>

      <button
        type="button"
        aria-expanded={expanded}
        onClick={() => setExpanded((value) => !value)}
        className="flex h-11 w-full items-center justify-center gap-2 rounded-input border border-border font-medium text-foreground hover:bg-cream-light focus-visible:outline-2 focus-visible:outline-accent md:hidden"
      >
        <ChevronDown aria-hidden className={`size-4 transition-transform ${expanded ? "rotate-180" : ""}`} />
        {expanded ? "Show less" : "Show full transcript"}
      </button>

      <button
        type="button"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        className="flex h-11 w-full items-center justify-center gap-2 rounded-input bg-accent-soft font-bold text-foreground hover:bg-accent-soft-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground"
      >
        <ArrowUp aria-hidden className="size-4" />
        Back To Top
      </button>
    </section>
  );
}
