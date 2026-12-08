import { randomUUID } from "node:crypto";
import { expect, test } from "@playwright/test";

const STUB = "http://localhost:4010";

interface Saved {
  body: { agentConversationId: string | null; messages: { role: string; content: string }[] };
  guestSession: string | null;
}

/** The chats the stub API has received, to find this test's chat by its unique text. */
async function savedChat(request: import("@playwright/test").APIRequestContext, text: string) {
  const response = await request.get(`${STUB}/__saved`);
  const all = (await response.json()) as Saved[];
  return all.find((item) => item.body.messages[0]?.content === text);
}

async function openChat(page: import("@playwright/test").Page) {
  await page.goto("/contact");
  await page.getByRole("button", { name: /Chat with/ }).click();
  const panel = page.getByRole("dialog", { name: "Support chat" });
  await expect(panel).toBeVisible();
  return panel;
}

async function sendMessage(panel: import("@playwright/test").Locator, text: string) {
  await panel.getByRole("textbox", { name: "Type a message" }).fill(text);
  await panel.getByRole("button", { name: "Send message" }).click();
  await expect(panel.getByText("is typing...")).toBeHidden({ timeout: 30_000 });
}

test.describe.configure({ mode: "serial" });

test.describe("saving the support chat", () => {
  test("New chat saves the chat under the guest session, then clears it", async ({ page, request }) => {
    const text = `Save test ${randomUUID()}`;
    const panel = await openChat(page);
    await sendMessage(panel, text);

    await panel.getByRole("button", { name: "New chat" }).click();
    await expect(panel.getByText(text, { exact: true })).toBeHidden({ timeout: 20_000 });

    await expect
      .poll(async () => (await savedChat(request, text)) !== undefined, { timeout: 10_000 })
      .toBe(true);
    const saved = (await savedChat(request, text))!;
    expect(saved.body.messages.map((m) => m.role)).toEqual(["customer", "agent"]);
    expect(saved.body.agentConversationId).toBeTruthy();
    expect(saved.guestSession).toHaveLength(43);
  });

  test("a failed save keeps the chat on screen, and New chat can be tried again", async ({ page, request }) => {
    const marker = `FAIL-${randomUUID()}`;
    await request.post(`${STUB}/__fail-when-contains`, { data: { text: marker } });

    const panel = await openChat(page);
    await sendMessage(panel, `${marker} hello`);

    await panel.getByRole("button", { name: "New chat" }).click();
    await expect(panel.getByText("Your chat is still here", { exact: false })).toBeVisible({ timeout: 20_000 });
    await expect(panel.getByText(`${marker} hello`, { exact: true })).toBeVisible();

    // The stub is told to stop failing; the second attempt saves the chat and clears it.
    await request.post(`${STUB}/__clear-failures`);
    await panel.getByRole("button", { name: "New chat" }).click();
    await expect(panel.getByText(`${marker} hello`, { exact: true })).toBeHidden({ timeout: 20_000 });
    await expect
      .poll(async () => (await savedChat(request, `${marker} hello`)) !== undefined, { timeout: 10_000 })
      .toBe(true);
  });

  test("leaving the website saves the open chat", async ({ page, request }) => {
    const text = `Leave test ${randomUUID()}`;
    const panel = await openChat(page);
    await sendMessage(panel, text);

    // A full navigation leaves the page: the pagehide listener sends the chat.
    await page.goto("/library");

    await expect
      .poll(async () => (await savedChat(request, text)) !== undefined, { timeout: 15_000 })
      .toBe(true);
  });
});
