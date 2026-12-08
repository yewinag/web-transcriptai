"use client";

import {
  Brain,
  ChevronDown,
  FileText,
  GraduationCap,
  Languages,
  PenLine,
  Search,
  Sparkles,
  type LucideIcon,
} from "lucide-react";
import { useId, useState, useTransition } from "react";
import Link from "next/link";
import { createAiResultAction } from "@/lib/actions/ai";
import type { AiErrorView } from "@/lib/ai-errors";
import { FeedbackDialog } from "@/components/feedback/FeedbackDialog";
import { CopyIconButton } from "@/components/ui/CopyIconButton";
import Image from "next/image";
import { Sparkle } from "@/components/ui/Sparkle";
import { AI_TITLES, TOOL_CATEGORIES, type AiTool } from "@/lib/ai-tools";
import { resultToText } from "@/lib/ai-text";
import { TRANSCRIPT_CHOICES } from "@/lib/transcript-languages";
import type { AiResult, AiType } from "@/types/ai";
import { AiResultView } from "./AiResultView";
import { OutputLanguageSelect } from "./OutputLanguageSelect";
import { useTranscriptLanguage } from "./TranscriptLanguage";

/**
 * Right column card: AI features and generated content (DESIGN.md result page §D).
 * Popular features and the four built tools run the backend. Tools without a
 * backend feature are shown as "Soon". Search filters the tools as you type.
 */

interface PopularFeature {
  type: AiType;
  subtitle: string;
  /** The illustration shown above the title, from public/images/features/. */
  image: string;
}

const POPULAR: PopularFeature[] = [
  { type: "summary", subtitle: "Comprehensive overview", image: "/images/features/summary-youtube-to-summary.png" },
  { type: "key_insights", subtitle: "Main takeaways", image: "/images/features/key-insights-youtube-to-insights.png" },
  { type: "clean_transcript", subtitle: "Remove filler words", image: "/images/features/clean-transcript-youtube-to-clean-text.png" },
  { type: "structured_notes", subtitle: "Comprehensive notes", image: "/images/features/structured-notes-youtube-to-notes.png" },
];

/** Pastel tint for each Popular Features card, by feature. */
const POPULAR_TINT: Record<AiType, string> = {
  summary: "bg-tint-mint",
  key_insights: "bg-tint-yellow",
  clean_transcript: "bg-tint-pink",
  structured_notes: "bg-tint-lavender",
};

/** Thin border colour for each Popular Features card, matching its tint. */
const POPULAR_BORDER: Record<AiType, string> = {
  summary: "border-line-mint",
  key_insights: "border-line-yellow",
  clean_transcript: "border-line-pink",
  structured_notes: "border-line-lavender",
};

/** Pill badge colour for each generated result, matching its card. */
const RESULT_BADGE: Record<AiType, string> = {
  summary: "bg-mint",
  key_insights: "bg-card-yellow",
  clean_transcript: "bg-card-pink",
  structured_notes: "bg-lavender",
};

/** Soft tint for each tool category row. */
const CATEGORY_TINT: Record<string, string> = {
  "Basic Content": "bg-tint-mint",
  Analysis: "bg-tint-yellow",
  "Study & Education": "bg-tint-lavender",
  "Content Creation": "bg-tint-pink",
  Specialized: "bg-cream-light",
};

const CATEGORY_ICONS: Record<string, LucideIcon> = {
  "Basic Content": FileText,
  Analysis: Brain,
  "Study & Education": GraduationCap,
  "Content Creation": PenLine,
  Specialized: Sparkles,
};

interface GeneratedItem {
  key: string;
  type: AiType;
  languageLabel: string;
  result: AiResult;
}

export function AiStudioPanel() {
  const { videoId, choice, isTranslating } = useTranscriptLanguage();
  const [query, setQuery] = useState("");
  const [openCategories, setOpenCategories] = useState<string[]>([]);
  const [generated, setGenerated] = useState<GeneratedItem[]>([]);
  const [runError, setRunError] = useState<AiErrorView | null>(null);
  const [isPending, startRequest] = useTransition();
  const searchId = useId();

  // A clean transcript is always in the video's own language.
  const languageFor = (type: AiType) =>
    type === "clean_transcript" || choice === "original" ? undefined : choice;

  const run = (type: AiType) => {
    const language = languageFor(type);
    const key = `${videoId}:${type}:${language ?? "original"}`;
    setRunError(null);
    if (generated.some((item) => item.key === key)) return;

    startRequest(async () => {
      const response = await createAiResultAction(videoId, type, language);
      if (!response.ok) {
        setRunError({ kind: response.kind, message: response.message });
        return;
      }
      const languageLabel =
        TRANSCRIPT_CHOICES.find((option) => option.value === (language ?? "original"))?.label ??
        "English";
      setGenerated((previous) => [
        { key, type, languageLabel, result: response.result },
        ...previous,
      ]);
    });
  };

  const disabled = isPending || isTranslating;
  const toggleCategory = (title: string) =>
    setOpenCategories((previous) =>
      previous.includes(title) ? previous.filter((t) => t !== title) : [...previous, title],
    );

  const search = query.trim().toLowerCase();
  const matchingTools = search
    ? TOOL_CATEGORIES.flatMap((category) =>
        category.tools.filter((tool) => tool.label.toLowerCase().includes(search)),
      )
    : [];

  const toolButton = (tool: AiTool) => {
    const className =
      "flex min-h-10 items-center justify-between gap-2 rounded-input border border-border bg-white px-3 py-2 text-left text-sm hover:bg-cream-light focus-visible:outline-2 focus-visible:outline-accent disabled:cursor-not-allowed disabled:opacity-50";
    if (!tool.type) {
      return (
        <button key={tool.label} type="button" disabled className={className}>
          {tool.label}
          <span className="text-xs text-muted">Soon</span>
        </button>
      );
    }
    return (
      <button
        key={tool.label}
        type="button"
        disabled={disabled}
        onClick={() => run(tool.type!)}
        className={className}
      >
        {tool.label}
      </button>
    );
  };

  return (
    <section
      aria-label="AI features"
      className="flex flex-col gap-5 rounded-card border border-border bg-white p-5"
    >
      <header className="flex items-start justify-between gap-3">
        <div className="flex flex-col gap-1">
          <h2 className="flex items-center gap-2 text-lg font-bold">
            <Sparkle className="size-4" />
            AI Features
          </h2>
          <p className="text-[13px] text-muted">
            Transform your transcript with AI-powered insights
          </p>
        </div>
        <FeedbackDialog page="result" youtubeVideoId={videoId} />
      </header>

      <label htmlFor={searchId} className="relative block">
        <Search aria-hidden className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted" />
        <input
          id={searchId}
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search AI features..."
          className="h-10 w-full rounded-input border border-border bg-white pr-3 pl-9 text-sm placeholder:text-muted"
        />
      </label>

      <div className="flex items-center justify-between gap-3 rounded-panel bg-cream p-3">
        <div className="flex items-center gap-2">
          <Languages aria-hidden className="size-5 shrink-0 text-foreground" />
          <div className="flex flex-col">
            <span className="text-sm font-bold">Output Language</span>
            <span className="text-xs text-muted">AI responses will be in this language</span>
          </div>
        </div>
        <OutputLanguageSelect />
      </div>

      <div className="flex flex-col gap-3 rounded-box bg-white p-4">
        <h3 className="flex items-center gap-2 font-bold">
          <Sparkle className="size-4" />
          Popular Features
        </h3>
        <div className="grid grid-cols-2 gap-3">
          {POPULAR.map(({ type, subtitle, image }) => (
            <button
              key={type}
              type="button"
              disabled={disabled}
              onClick={() => run(type)}
              className={`flex flex-col items-center gap-1.5 rounded-box border p-3 text-center shadow-sm transition duration-200 hover:-translate-y-1 hover:shadow-md focus-visible:outline-2 focus-visible:outline-accent disabled:cursor-wait disabled:opacity-60 ${POPULAR_TINT[type]} ${POPULAR_BORDER[type]}`}
            >
              <span className="flex h-24 w-full items-center justify-center">
                <Image
                  src={image}
                  alt=""
                  width={510}
                  height={200}
                  className="float-slow h-full w-auto max-w-full object-contain mix-blend-multiply"
                />
              </span>
              <span className="text-xs font-bold">{AI_TITLES[type]}</span>
              <span className="text-[11px] text-muted">{subtitle}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="flex flex-col gap-3 rounded-box border border-border p-4">
        <div className="flex items-center justify-between gap-3">
          <div className="flex flex-col">
            <h3 className="font-bold">Generated Content</h3>
            <p className="text-xs text-muted">AI outputs generated from this transcript</p>
          </div>
          <button
            type="button"
            disabled={generated.length === 0}
            onClick={() => {
              setGenerated([]);
              setRunError(null);
            }}
            className="rounded-input px-2 py-1 text-sm font-medium text-muted hover:bg-black/5 hover:text-foreground disabled:cursor-not-allowed disabled:opacity-50"
          >
            Clear all
          </button>
        </div>

        {isPending && (
          <p role="status" className="text-sm text-muted">
            Working... A long video can take a few minutes.
          </p>
        )}
        {runError && (
          <div role="alert" className="rounded-input border border-error/40 bg-error/5 p-3 text-sm text-error">
            <p>{runError.message}</p>
            {runError.kind === "guest" && (
              <p className="mt-2 flex gap-4 font-bold">
                <Link href="/register" className="underline">
                  Register
                </Link>
                <Link href="/login" className="underline">
                  Log in
                </Link>
              </p>
            )}
            {runError.kind === "pro_only" && (
              <p className="mt-2 text-ink">
                <Link href="/contact" className="font-bold underline">
                  Contact TranscriptAI about Pro
                </Link>
              </p>
            )}
          </div>
        )}
        {generated.length === 0 && !isPending && !runError && (
          <p className="text-sm text-muted">Choose an AI feature to generate content.</p>
        )}
        {generated.map((item, index) => (
          <details key={item.key} open={index === 0} className="rounded-input border border-border p-3">
            <summary className="cursor-pointer font-bold">
              <span className={`mr-2 rounded-pill px-2.5 py-0.5 text-xs font-bold ${RESULT_BADGE[item.type]}`}>
                {AI_TITLES[item.type]}
              </span>
              <span className="text-xs font-normal text-muted">{item.languageLabel}</span>
            </summary>
            <div className="mt-3 flex flex-col gap-2">
              <div className="flex justify-end">
                <CopyIconButton
                  text={resultToText(item.result)}
                  label={`Copy ${AI_TITLES[item.type]}`}
                />
              </div>
              <AiResultView result={item.result} />
            </div>
          </details>
        ))}
      </div>

      {search ? (
        <div className="flex flex-col gap-2">
          {matchingTools.length > 0 ? (
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">{matchingTools.map(toolButton)}</div>
          ) : (
            <p className="text-sm text-muted">No AI features match &quot;{query.trim()}&quot;.</p>
          )}
        </div>
      ) : (
        <div className="flex flex-col gap-3">
          {TOOL_CATEGORIES.map((category) => {
            const Icon = CATEGORY_ICONS[category.title] ?? Sparkles;
            const open = openCategories.includes(category.title);
            const panelId = `${searchId}-${category.title.replace(/\W+/g, "-")}`;
            return (
              <div key={category.title} className={`rounded-panel ${CATEGORY_TINT[category.title] ?? "bg-cream"}`}>
                <button
                  type="button"
                  aria-expanded={open}
                  aria-controls={panelId}
                  onClick={() => toggleCategory(category.title)}
                  className="flex w-full items-center gap-3 p-3.5 text-left focus-visible:outline-2 focus-visible:outline-accent"
                >
                  <span className="grid size-8 shrink-0 place-items-center rounded-full bg-white/70">
                    <Icon aria-hidden className="size-4" />
                  </span>
                  <span className="flex flex-1 flex-col">
                    <span className="text-sm font-bold">{category.title}</span>
                    <span className="text-xs text-muted">{category.subtitle}</span>
                  </span>
                  <ChevronDown
                    aria-hidden
                    className={`size-4 text-muted transition-transform ${open ? "rotate-180" : ""}`}
                  />
                </button>
                {open && (
                  <div id={panelId} className="grid grid-cols-2 gap-2 px-3.5 pb-3.5 sm:grid-cols-3">
                    {category.tools.map(toolButton)}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

    </section>
  );
}
