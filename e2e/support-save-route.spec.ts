import { expect, test } from "@playwright/test";

const chat = {
  agentConversationId: null,
  messages: [{ role: "customer", content: "Hello" }],
};

test.describe("POST /api/support/save", () => {
  test("refuses a request with no Origin header", async ({ request }) => {
    const response = await request.post("/api/support/save", { data: chat });
    expect(response.status()).toBe(403);
  });

  test("refuses a request from another site", async ({ request }) => {
    const response = await request.post("/api/support/save", {
      data: chat,
      headers: { origin: "https://example.com" },
    });
    expect(response.status()).toBe(403);
  });

  test("passes the origin check, then needs a login or guest cookie", async ({ request, baseURL }) => {
    // No cookies are sent here, so the route stops before it calls the API.
    const response = await request.post("/api/support/save", {
      data: chat,
      headers: { origin: baseURL! },
    });
    expect(response.status()).toBe(400);
  });
});
