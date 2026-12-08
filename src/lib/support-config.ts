/**
 * Support chat settings on the website. The website never calls the customer-service agent itself: the API does,
 * and it stores the conversation.
 */

export const MAX_MESSAGE_LENGTH = 1000;

/** Demo mode: AGENT_MOCK=true answers from scripted replies. Nothing is sent to the API or saved. */
export function isMockAgent(): boolean {
  return process.env.AGENT_MOCK?.trim() === "true";
}
