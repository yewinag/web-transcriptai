"use server";

import { redirect } from "next/navigation";
import { BackendError, fetchTranscript, fetchTranslatedTranscript } from "@/lib/backend";
import { isTranslationTarget, type TranslationTarget } from "@/lib/transcript-languages";
import { getSessionToken } from "@/lib/session";
import type { TranscriptSegment } from "@/types/transcript";

/** Form state for the homepage input: null until a submit fails. */
export type TranscriptFormState = { message: string } | null;

/** Result of a translation request. Shaped for the client: no thrown errors cross the action boundary. */
export type TranslateResult =
  | { ok: true; segments: TranscriptSegment[] }
  | { ok: false; message: string };

/**
 * Form action behind the homepage URL input. On success it redirects to the
 * transcript result page; on failure it returns a message to show below the input.
 */
export async function getTranscriptAction(
  _previous: TranscriptFormState,
  formData: FormData,
): Promise<TranscriptFormState> {
  const url = String(formData.get("url") ?? "").trim();
  if (!url) {
    return { message: "Please paste a YouTube URL." };
  }

  let videoId: string;
  try {
    ({ videoId } = await fetchTranscript(url, await getSessionToken()));
  } catch (error) {
    // Expected failures are shown to the user; anything else is a bug and is rethrown.
    if (error instanceof BackendError) {
      return { message: error.message };
    }
    throw error;
  }

  // Called outside the try block: redirect() works by throwing.
  redirect(`/transcript/${encodeURIComponent(videoId)}`);
}

/** Translates the transcript of a video into `to`, for the result page's Translate menu. */
export async function translateTranscriptAction(
  videoId: string,
  to: TranslationTarget | string,
): Promise<TranslateResult> {
  if (!isTranslationTarget(to)) {
    return { ok: false, message: "This language is not available." };
  }

  try {
    const transcript = await fetchTranslatedTranscript(videoId, to, await getSessionToken());
    return { ok: true, segments: transcript.segments };
  } catch (error) {
    // Expected failures are shown to the user; anything else is a bug and is rethrown.
    if (error instanceof BackendError) {
      return { ok: false, message: error.message };
    }
    throw error;
  }
}
