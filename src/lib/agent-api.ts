/**
 * Server-only client for the customer-service agent server. The website calls the
 * agent itself; the API only receives the finished chat. Reads AGENT_API_URL (the
 * server's base URL, e.g. http://localhost:8000) and optionally AGENT_API_KEY from
 * the fe environment (fe/.env). Do not import this module from a Client Component.
 */

const TIMEOUT_MS = 30_000;

/** POST {base}/api/v1/chat */
const CHAT_PATH = "/api/v1/chat";

/** An error the customer can be shown. `status` is null when no HTTP response came back. */
export class AgentError extends Error {
  readonly status: number | null;

  constructor(message: string, status: number | null, options?: { cause?: unknown }) {
    super(message, options);
    this.name = "AgentError";
    this.status = status;
  }
}

/** True once AGENT_API_URL is set. Otherwise the chat cannot answer. */
export function isAgentConfigured(): boolean {
  return Boolean(process.env.AGENT_API_URL?.trim());
}

export interface AgentMessageRequest {
  message: string;
  /** Leave out to start a new chat; send back the one from the previous reply to continue it. */
  conversation_id?: string;
}

export interface AgentMessageResponse {
  reply: string;
  /** Where the answer came from. The shape is not specified by the agent API yet. */
  sources: unknown[];
  conversation_id: string;
}

/** Sends one customer message and returns the agent's reply. */
export async function sendAgentMessage(body: AgentMessageRequest): Promise<AgentMessageResponse> {
  const baseUrl = process.env.AGENT_API_URL?.trim();
  if (!baseUrl) {
    throw new AgentError("The support chat is not available yet.", null);
  }
  const apiKey = process.env.AGENT_API_KEY?.trim();

  const headers: Record<string, string> = { "Content-Type": "application/json" };
  if (apiKey) headers["x-api-key"] = apiKey;

  let response: Response;
  try {
    response = await fetch(new URL(CHAT_PATH, baseUrl), {
      method: "POST",
      headers,
      body: JSON.stringify(body),
      cache: "no-store",
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });
  } catch (error) {
    const timedOut = error instanceof Error && error.name === "TimeoutError";
    throw new AgentError(
      timedOut
        ? "The support agent is taking too long. Please try again."
        : "The support agent is not reachable. Please try again later.",
      null,
      { cause: error },
    );
  }

  if (!response.ok) {
    throw new AgentError("The support agent could not answer. Please try again.", response.status);
  }
  return (await response.json()) as AgentMessageResponse;
}
