/**
 * What the user sees when an AI request is refused. The backend sends an
 * English message; the website shows these instead, chosen by HTTP status.
 */
export type AiErrorKind = "pro_only" | "limit" | "sign_in" | "guest" | "other";

export interface AiErrorView {
  kind: AiErrorKind;
  message: string;
}

/** Shown to a guest who tries an AI feature. */
export const GUEST_MESSAGE = "Create a free account or log in to use AI features.";

const MESSAGES: Record<Exclude<AiErrorKind, "other">, string> = {
  pro_only:
    "This AI feature is part of TranscriptAI Pro. The AI summary is available on the free plan. Pro is assigned by the TranscriptAI team.",
  limit:
    "You have used your AI requests for this 24-hour period. Your limit resets 24 hours after your first request in this period. Pro includes more AI requests.",
  sign_in: "Your session has ended. Please log in again.",
  guest: GUEST_MESSAGE,
};

/** Maps a failed AI request's HTTP status to the message to show. */
export function aiErrorFor(status: number | null, fallback: string): AiErrorView {
  if (status === 403) return { kind: "pro_only", message: MESSAGES.pro_only };
  if (status === 429) return { kind: "limit", message: MESSAGES.limit };
  if (status === 401) return { kind: "sign_in", message: MESSAGES.sign_in };
  return { kind: "other", message: fallback };
}
