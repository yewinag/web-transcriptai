"use server";

import { guestSessionToken } from "@/lib/guest-session";
import { BackendError, type FeedbackBody, submitFeedback } from "@/lib/backend";
import { getSessionToken } from "@/lib/session";

export type FeedbackActionState = { ok: true } | { ok: false; message: string } | null;

const FALLBACK_MESSAGE = "Your feedback could not be sent. Please try again.";

/**
 * Sends feedback from the Feedback dialog. The backend takes the signed-in user
 * when there is one; the guest session is sent too, so an expired login still
 * keeps the feedback.
 */
export async function submitFeedbackAction(
  _previous: FeedbackActionState,
  formData: FormData,
): Promise<FeedbackActionState> {
  const youtubeVideoId = String(formData.get("youtubeVideoId") ?? "");
  const body: FeedbackBody = {
    page: String(formData.get("page") ?? "") as FeedbackBody["page"],
    rating: Number(formData.get("rating")),
    title: String(formData.get("title") ?? ""),
    description: String(formData.get("description") ?? ""),
    ...(youtubeVideoId ? { youtubeVideoId } : {}),
  };

  const token = await getSessionToken();
  const guest = await guestSessionToken();
  try {
    await submitFeedback(body, token, guest);
    return { ok: true };
  } catch (error) {
    // Expected failures (validation, unreachable service) are shown; anything else is a bug.
    if (error instanceof BackendError) {
      return { ok: false, message: error.message || FALLBACK_MESSAGE };
    }
    throw error;
  }
}
