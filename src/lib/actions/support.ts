"use server";

import { mockAgentReply } from "@/lib/agent-mock";
import { AgentError, isAgentConfigured, sendAgentMessage } from "@/lib/agent-api";
import { BackendError, saveSupportChat, type SupportChatBody } from "@/lib/backend";
import { guestSessionToken } from "@/lib/guest-session";
import { getSessionToken } from "@/lib/session";
import { isMockAgent, MAX_MESSAGE_LENGTH } from "@/lib/support-config";

export type SupportSendResult =
  | { ok: true; reply: string; sources: unknown[]; agentConversationId: string }
  | { ok: false; message: string };

/**
 * Sends one customer message to the agent. `agentConversationId` is the one from the
 * previous reply (omit it for the first message). Nothing is saved here: the chat is
 * saved when the customer starts a new chat or leaves. Errors are returned, not thrown.
 */
export async function sendSupportMessageAction(
  message: string,
  agentConversationId?: string,
): Promise<SupportSendResult> {
  const text = message.trim();
  if (!text) return { ok: false, message: "Please type a message." };
  if (text.length > MAX_MESSAGE_LENGTH) {
    return { ok: false, message: `Please keep messages under ${MAX_MESSAGE_LENGTH} characters.` };
  }
  // Starts the guest session on the first message, so a chat left without "New chat" can still be
  // saved under this browser when the page is left (the leave request carries only cookies).
  await guestSessionToken();
  if (isMockAgent()) {
    // Demo mode: a short pause so the typing line shows, then a scripted reply.
    await new Promise((resolve) => setTimeout(resolve, 700));
    const demo = mockAgentReply(text, agentConversationId);
    return { ok: true, reply: demo.reply, sources: demo.sources, agentConversationId: demo.conversation_id };
  }
  if (!isAgentConfigured()) {
    return { ok: false, message: "The support chat is not available yet." };
  }

  try {
    const response = await sendAgentMessage({
      message: text,
      ...(agentConversationId ? { conversation_id: agentConversationId } : {}),
    });
    return {
      ok: true,
      reply: response.reply,
      sources: response.sources,
      agentConversationId: response.conversation_id,
    };
  } catch (error) {
    // Expected failures are shown to the customer; anything else is a bug and is rethrown.
    if (error instanceof AgentError) return { ok: false, message: error.message };
    throw error;
  }
}

/**
 * Saves a finished chat under the signed-in user, or the guest's session. Returns a
 * message if it could not be saved, or null.
 */
export async function saveSupportChatAction(chat: SupportChatBody): Promise<string | null> {
  const token = await getSessionToken();
  const guest = await guestSessionToken();
  try {
    await saveSupportChat(chat, token, guest);
    return null;
  } catch (error) {
    if (error instanceof BackendError) return error.message;
    throw error;
  }
}
