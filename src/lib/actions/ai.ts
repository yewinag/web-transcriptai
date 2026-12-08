"use server";

import { aiErrorFor, GUEST_MESSAGE, type AiErrorView } from "@/lib/ai-errors";
import { BackendError, createAiResult } from "@/lib/backend";
import { getSessionToken } from "@/lib/session";
import { isTranslationTarget } from "@/lib/transcript-languages";
import { AI_TYPES, type AiResult, type AiType } from "@/types/ai";

/** Shaped for the client: no thrown errors cross the action boundary. */
export type AiActionResult = { ok: true; result: AiResult } | ({ ok: false } & AiErrorView);

/**
 * Runs one AI feature on a video. The backend returns a saved result when it has
 * one; otherwise this is a paid AI call, so only a click may start it.
 */
export async function createAiResultAction(
  videoId: string,
  type: AiType,
  /** Omitted: the language of the video. */
  language?: string,
): Promise<AiActionResult> {
  if (!AI_TYPES.includes(type) || (language !== undefined && !isTranslationTarget(language))) {
    return { ok: false, kind: "other", message: "This option is not available." };
  }

  // AI features need an account. Guests are sent to register or log in.
  const token = await getSessionToken();
  if (!token) return { ok: false, kind: "guest", message: GUEST_MESSAGE };

  try {
    const result = await createAiResult(videoId, type, language, token);
    return { ok: true, result };
  } catch (error) {
    // Expected failures are shown to the user; anything else is a bug and is rethrown.
    if (error instanceof BackendError) {
      return { ok: false, ...aiErrorFor(error.status, error.message) };
    }
    throw error;
  }
}
