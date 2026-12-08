"use client";

import Image from "next/image";
import { Star, X } from "lucide-react";
import { useActionState, useRef, useState } from "react";
import { homepageData } from "@/data/homepage";
import { type FeedbackActionState, submitFeedbackAction } from "@/lib/actions/feedback";

interface FeedbackDialogProps {
  /** Where the feedback was written. */
  page: "contact" | "result";
  /** The video on the result page. */
  youtubeVideoId?: string;
}

const RATINGS = [1, 2, 3, 4, 5] as const;

/**
 * A Feedback button that opens a dialog: 1 to 5 stars, a title and a description.
 * Every submission is kept on the server; nothing is shown publicly.
 */
export function FeedbackDialog({ page, youtubeVideoId }: FeedbackDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [rating, setRating] = useState(0);
  const [state, formAction, isPending] = useActionState<FeedbackActionState, FormData>(
    submitFeedbackAction,
    null,
  );

  return (
    <>
      <button
        type="button"
        onClick={() => dialogRef.current?.showModal()}
        className="inline-flex h-10 items-center justify-center rounded-input border border-border bg-white px-4 text-sm font-bold transition-colors hover:bg-accent-soft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground"
      >
        Feedback
      </button>

      <dialog
        ref={dialogRef}
        aria-labelledby={`feedback-title-${page}`}
        className="m-auto w-[min(90vw,20rem)] rounded-card border border-border bg-white p-0 text-sm text-foreground shadow-md backdrop:bg-black/30"
      >
        <form action={formAction} className="flex flex-col gap-3 p-4">
          <div className="relative flex flex-col items-center gap-1 text-center">
            <p className="flex items-center gap-2 text-base font-extrabold tracking-tight">
              <Image src="/logo.svg" alt="" width={24} height={24} className="size-6" />
              {homepageData.navbar.logo}
            </p>
            <h2 id={`feedback-title-${page}`} className="text-sm font-bold">
              Send feedback
            </h2>
            <button
              type="button"
              aria-label="Close"
              onClick={() => dialogRef.current?.close()}
              className="absolute -top-1 -right-1 grid size-8 place-items-center rounded-input text-muted hover:bg-black/5 hover:text-foreground focus-visible:outline-2 focus-visible:outline-accent"
            >
              <X aria-hidden className="size-4" />
            </button>
          </div>

          <input type="hidden" name="page" value={page} />
          {youtubeVideoId && <input type="hidden" name="youtubeVideoId" value={youtubeVideoId} />}

          <fieldset className="flex flex-col gap-1">
            <legend className="font-medium">Rating</legend>
            <div className="flex gap-0.5">
              {RATINGS.map((value) => (
                <label key={value} className="cursor-pointer p-0.5">
                  <input
                    type="radio"
                    name="rating"
                    value={value}
                    checked={rating === value}
                    onChange={() => setRating(value)}
                    required
                    className="peer sr-only"
                  />
                  <Star
                    aria-hidden
                    className={`size-6 transition-colors ${value <= rating ? "fill-amber-400 text-amber-400" : "text-border"} peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-foreground`}
                  />
                  <span className="sr-only">{value} {value === 1 ? "star" : "stars"}</span>
                </label>
              ))}
            </div>
          </fieldset>

          <label className="flex flex-col gap-1 font-medium">
            Title
            <input
              name="title"
              type="text"
              required
              maxLength={120}
              className="h-9 w-full rounded-input border border-border bg-white px-3 text-sm font-normal focus:outline-2 focus:outline-accent-strong"
            />
          </label>

          <label className="flex flex-col gap-1 font-medium">
            Description
            <textarea
              name="description"
              required
              maxLength={2000}
              rows={3}
              className="w-full rounded-input border border-border bg-white px-3 py-2 text-sm font-normal focus:outline-2 focus:outline-accent-strong"
            />
          </label>

          {state && (
            <p role={state.ok ? "status" : "alert"} className={state.ok ? "text-pill-green" : "text-error"}>
              {state.ok ? "Thank you. Your feedback has been sent." : state.message}
            </p>
          )}

          <button
            type="submit"
            disabled={isPending}
            aria-busy={isPending}
            className="h-9 rounded-input bg-accent text-sm font-bold shadow-sm transition-colors hover:bg-accent-soft-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground disabled:cursor-not-allowed disabled:opacity-50"
          >
            {isPending ? "Sending..." : "Submit feedback"}
          </button>
        </form>
      </dialog>
    </>
  );
}
