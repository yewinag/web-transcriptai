/**
 * Server-only client for the TranscriptAI backend (nodejs-service).
 *
 * Runs only on the Next.js server: it reads API_URL and API_KEY from the
 * server environment (fe/.env). API_KEY must never be exposed to the browser,
 * so do not import this module from a Client Component.
 */
import type { AiResult, AiType } from "@/types/ai";
import type { Session, User } from "@/types/auth";
import type { HistoryPage } from "@/types/history";
import type { TranscriptResponse } from "@/types/transcript";

const TIMEOUT_MS = 60_000;
// A long clean transcript takes minutes. Node's fetch gives up at 5 anyway.
const AI_TIMEOUT_MS = 295_000;

/** An error the user can be shown. `status` is null when no HTTP response came back. */
export class BackendError extends Error {
  readonly status: number | null;

  constructor(message: string, status: number | null, options?: { cause?: unknown }) {
    super(message, options);
    this.name = "BackendError";
    this.status = status;
  }
}

function requireEnv(name: "API_URL" | "API_KEY"): string {
  const value = process.env[name]?.trim();
  if (!value) {
    throw new BackendError(`${name} is not set in fe/.env.`, null);
  }
  return value;
}

/** The backend's error body is `{ message: string | string[] }` (Nest default). */
async function readErrorMessage(response: Response): Promise<string> {
  const fallback = `The transcript service returned an error (HTTP ${response.status}).`;
  let body: unknown;
  try {
    body = await response.json();
  } catch {
    // The body is not JSON, so the fallback message is the only detail available.
    return fallback;
  }
  const message = (body as { message?: unknown } | null)?.message;
  if (typeof message === "string") return message;
  if (Array.isArray(message) && message.every((item) => typeof item === "string")) {
    return message.join(" ");
  }
  return fallback;
}

interface RequestOptions {
  method?: "GET" | "POST" | "PATCH";
  body?: object;
  /** The user's login token, for routes that need a logged-in user. */
  token?: string;
  /** The browser's guest session token, for guests (no login). */
  guestSession?: string;
  timeoutMs?: number;
}

/** Calls the backend with the API key. `path` starts with "/". */
async function request<T>(
  path: string,
  { method = "GET", body, token, guestSession, timeoutMs = TIMEOUT_MS }: RequestOptions = {},
): Promise<T> {
  const baseUrl = requireEnv("API_URL");
  const headers: Record<string, string> = { "x-api-key": requireEnv("API_KEY") };
  if (body) headers["Content-Type"] = "application/json";
  if (token) headers.Authorization = `Bearer ${token}`;
  if (guestSession) headers["x-guest-session"] = guestSession;

  let response: Response;
  try {
    response = await fetch(new URL(path, baseUrl), {
      method,
      headers,
      body: body && JSON.stringify(body),
      cache: "no-store",
      signal: AbortSignal.timeout(timeoutMs),
    });
  } catch (error) {
    const timedOut = error instanceof Error && error.name === "TimeoutError";
    throw new BackendError(
      timedOut
        ? "This is taking a long time. Please try again in a few minutes."
        : "The transcript service is not reachable. Please try again later.",
      null,
      { cause: error },
    );
  }

  if (!response.ok) {
    throw new BackendError(await readErrorMessage(response), response.status);
  }
  // 204 has no body.
  if (response.status === 204) return undefined as T;
  return (await response.json()) as T;
}

/** Fetches the original-language transcript of a YouTube URL or video ID. */
export function fetchTranscript(
  url: string,
  /** A logged-in user's token saves the video to their library. */
  token?: string,
): Promise<TranscriptResponse> {
  return request(`/videos/transcript?${new URLSearchParams({ url })}`, { token });
}

export function registerUser(body: {
  email: string;
  password: string;
  confirmPassword: string;
}): Promise<Session> {
  return request("/auth/register", { method: "POST", body });
}

export function loginUser(body: {
  email: string;
  password: string;
}): Promise<Session> {
  return request("/auth/login", { method: "POST", body });
}

export function fetchUser(token: string): Promise<User> {
  return request("/auth/me", { token });
}

export function updateUserName(token: string, name: string): Promise<User> {
  return request("/auth/me", { method: "PATCH", token, body: { name } });
}

export function fetchHistory(token: string, page: number): Promise<HistoryPage> {
  return request(`/videos/history?page=${page}`, { token });
}

export function refreshAccessToken(refreshToken: string): Promise<{ token: string }> {
  return request("/auth/refresh", { method: "POST", body: { refreshToken } });
}

export function logoutUser(refreshToken: string): Promise<void> {
  return request("/auth/logout", { method: "POST", body: { refreshToken } });
}

/** The transcript translated into `to`, one sentence per segment with the original timestamps. */
export function fetchTranslatedTranscript(
  url: string,
  to: string,
  token?: string,
): Promise<TranscriptResponse> {
  return request(`/videos/transcript/translate?${new URLSearchParams({ url, to })}`, {
    token,
  });
}

/** A summary, key insights, clean transcript or notes. `language` omitted: the video's. */
export interface FeedbackBody {
  page: "contact" | "result";
  rating: number;
  title: string;
  description: string;
  /** Only for the result page. */
  youtubeVideoId?: string;
}

/** Saves website feedback for the signed-in user, or for this guest's browser session. */
export function submitFeedback(
  body: FeedbackBody,
  token?: string,
  guestSession?: string,
): Promise<{ id: string }> {
  return request("/feedback", { method: "POST", body, token, guestSession });
}

export interface SupportChatBody {
  /** The agent's id for the chat, if the agent answered. */
  agentConversationId: string | null;
  messages: { role: "customer" | "agent"; content: string; sources?: unknown[] }[];
}

/** Saves a finished chat (when the customer starts a new one or leaves) for the signed-in user or the guest. */
export function saveSupportChat(
  body: SupportChatBody,
  token?: string,
  guestSession?: string,
): Promise<{ conversationId: string }> {
  return request("/support/conversations", { method: "POST", body, token, guestSession });
}

export function createAiResult(
  url: string,
  type: AiType,
  language?: string,
  token?: string,
  guestSession?: string,
): Promise<AiResult> {
  return request("/ai", {
    method: "POST",
    body: { url, type, language },
    token,
    guestSession,
    timeoutMs: AI_TIMEOUT_MS,
  });
}
