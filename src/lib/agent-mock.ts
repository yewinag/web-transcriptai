/**
 * Scripted replies for demo mode (AGENT_MOCK=true). The answers follow the
 * homepage FAQ, so the demo does not promise anything the product does not do.
 * Nothing here calls the agent server.
 */
import { SUPPORT_AGENT_NAME } from "@/lib/support";

export const MOCK_GREETING = `Hi, I'm ${SUPPORT_AGENT_NAME}, TranscriptAI's customer support. How can I help you today?`;

/** Any message without a scripted match gets this reply, so every message shows a response. */
function fallbackReply(message: string): string {
  const quoted = message.length > 200 ? `${message.slice(0, 200)}…` : message;
  return `You said: "${quoted}". This is a demo reply. The live agent will answer this question.`;
}

interface ScriptedReply {
  /** Lower-case words; the reply is used when the message contains any of them. */
  words: string[];
  reply: string;
}

const SCRIPT: ScriptedReply[] = [
  {
    words: ["hello", "hi", "hey"],
    reply: `Hello! I'm ${SUPPORT_AGENT_NAME}. Ask me about transcripts, translation, AI summaries or your account.`,
  },
  {
    words: ["transcript", "transcripts", "caption", "captions"],
    reply:
      "TranscriptAI reads the English captions of a YouTube video and turns them into a readable transcript. Paste a YouTube link into the box on the homepage to start.",
  },
  {
    words: ["translate", "translation", "burmese", "myanmar"],
    reply:
      "Under the transcript, choose Translate to Burmese to see the Burmese version. Choose Translate to English to go back to the original.",
  },
  {
    words: ["summary", "summarize", "summarise", "summaries"],
    reply:
      "AI Summary gives you a short overview of the whole video. You need a free account or a log-in to use AI features.",
  },
  {
    words: ["price", "pricing", "pro", "cost", "plan", "plans"],
    reply:
      "The AI summary is available on the free plan. TranscriptAI Pro includes more AI requests, and the TranscriptAI team assigns it.",
  },
  {
    words: ["timestamp", "timestamps", "jump", "seek"],
    reply:
      "Turn on Timestamp in the transcript panel, then click a timestamp to jump the video to that moment.",
  },
  {
    words: ["error", "fail", "failed", "why", "no"],
    reply:
      "Some videos have no English captions, so no transcript can be made for them. Try another video, or check that the video has captions.",
  },
];

/** Picks a scripted reply for one customer message. */
/** A scripted reply in the same shape the API returns. */
export function mockAgentReply(message: string, conversationId?: string): { reply: string; sources: unknown[]; conversation_id: string } {
  const words = new Set(message.toLowerCase().split(/[^\p{L}\p{N}]+/u));
  const match = SCRIPT.find((entry) => entry.words.some((word) => words.has(word)));
  return {
    reply: match?.reply ?? fallbackReply(message),
    sources: [],
    conversation_id: conversationId ?? crypto.randomUUID(),
  };
}
