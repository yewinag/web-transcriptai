import { connection } from "next/server";
import { isMockAgent } from "@/lib/support-config";
import { MOCK_GREETING } from "@/lib/agent-mock";
import { SupportChat } from "./SupportChat";

/**
 * Reads the demo setting on each request. The chat is always on: the API answers
 * with a clear message when the agent is not configured.
 */
export async function SupportChatGate() {
  await connection();
  const demo = isMockAgent();
  return (
    <SupportChat
      demo={demo}
      openingMessage={demo ? MOCK_GREETING : undefined}
    />
  );
}
