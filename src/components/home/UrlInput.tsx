"use client";

import { useActionState, useRef, type FormEvent } from "react";
import {
  getTranscriptAction,
  type TranscriptFormState,
} from "@/lib/actions/transcript";

interface UrlInputProps {
  placeholder: string;
  buttonLabel: string;
  /** "hero": white input and green button on the white homepage. "compact": the result-page banner on green. "footer": the compact box in the pastel footer. */
  variant?: "hero" | "compact" | "footer";
}

const initialState: TranscriptFormState = null;

/** The hero input's id. The footer scrolls to it when it is submitted empty. */
const HERO_INPUT_ID = "hero-url-input";

/**
 * YouTube URL input group (DESIGN.md §2.B). Submits to the server action, which
 * redirects to the result on success or shows an error below the input.
 */
export function UrlInput({ placeholder, buttonLabel, variant = "compact" }: UrlInputProps) {
  const [state, formAction, isPending] = useActionState(
    getTranscriptAction,
    initialState,
  );
  const hero = variant === "hero";
  const footer = variant === "footer";
  const inputRef = useRef<HTMLInputElement>(null);

  /**
   * An empty footer submit moves the visitor up to the hero input instead of showing
   * an error at the bottom of the page. A pasted link still submits from the footer.
   */
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    if (!footer || inputRef.current?.value.trim()) return;
    const heroInput = document.getElementById(HERO_INPUT_ID);
    if (!heroInput) return;
    event.preventDefault();
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    heroInput.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "center" });
    heroInput.focus({ preventScroll: true });
  };

  return (
    <div
      className={
        footer
          ? "flex w-full flex-col gap-2"
          : hero
            ? "flex w-full max-w-xl flex-col gap-3"
            : "flex w-full flex-col items-center gap-6"
      }
    >
      <form
        action={formAction}
        onSubmit={handleSubmit}
        className={
          footer
            ? "flex w-full flex-col gap-2 sm:flex-row"
            : hero
              ? "flex w-full flex-col gap-3 sm:flex-row"
              : "flex w-full max-w-2xl flex-col gap-3 sm:flex-row"
        }
      >
        {/* type="text": the backend decides what counts as a YouTube URL or ID. */}
        <input
          ref={inputRef}
          id={hero ? HERO_INPUT_ID : undefined}
          name="url"
          type="text"
          inputMode="url"
          autoComplete="off"
          spellCheck={false}
          placeholder={placeholder}
          aria-label={placeholder}
          className={
            footer
              ? "h-12 w-full min-w-0 rounded-input border border-line-mint bg-white px-4 text-base text-navy shadow-sm placeholder:text-subtle focus:outline-2 focus:outline-emerald sm:flex-1"
              : hero
              ? "h-12 w-full min-w-0 rounded-input border border-slate-200 bg-white px-4 text-base text-navy shadow-sm placeholder:text-subtle focus:outline-2 focus:outline-brand sm:flex-1"
              : "h-12 w-full min-w-0 rounded-input sm:flex-1 border border-black/10 bg-white px-4 text-base text-foreground shadow-sm placeholder:text-muted focus:outline-2 focus:outline-accent-strong"
          }
        />
        <button
          type="submit"
          disabled={isPending}
          aria-busy={isPending}
          className={
            footer
              ? "h-12 w-full shrink-0 rounded-input bg-emerald px-5 font-bold text-white shadow-sm transition-transform hover:-translate-y-0.5 hover:bg-brand-strong focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-strong disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:translate-y-0 motion-reduce:hover:translate-y-0 sm:w-auto"
              : hero
              ? "h-12 w-full shrink-0 rounded-input bg-brand px-6 font-bold text-navy shadow-sm transition-colors hover:bg-brand-strong hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-strong disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:bg-brand disabled:hover:text-navy sm:w-auto"
              : "h-12 w-full shrink-0 rounded-input bg-accent px-6 font-bold text-foreground shadow-sm transition-colors hover:bg-accent-soft-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground disabled:cursor-not-allowed disabled:opacity-50 disabled:shadow-none disabled:hover:bg-accent sm:w-auto"
          }
        >
          {buttonLabel}
        </button>
      </form>

      {state && (
        <p
          role="alert"
          className="w-full max-w-2xl rounded-input bg-white px-4 py-3 text-left text-base text-foreground shadow-sm"
        >
          {state.message}
        </p>
      )}
    </div>
  );
}
