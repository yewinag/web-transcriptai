import { expect, test } from "@playwright/test";

test("the support chat keeps a fixed height and scrolls its messages", async ({ page }) => {
  // Twelve demo replies, each with a short pause, take longer than the default 30 seconds.
  test.setTimeout(120_000);
  await page.goto("/contact");
  await page.getByRole("button", { name: /Chat with/ }).click();
  const panel = page.getByRole("dialog", { name: "Support chat" });
  await expect(panel).toBeVisible();

  const input = panel.getByRole("textbox", { name: "Type a message" });
  const send = panel.getByRole("button", { name: "Send message" });
  const heightBefore = (await panel.boundingBox())!.height;

  for (let i = 1; i <= 12; i++) {
    await input.fill(`Message number ${i}`);
    await send.click();
    await expect(panel.getByText("is typing...")).toBeHidden({ timeout: 20_000 });
  }

  const log = panel.getByRole("log").or(panel.locator('[aria-live="polite"]'));
  await expect
    .poll(async () => log.evaluate((el) => el.scrollHeight > el.clientHeight))
    .toBe(true);

  // The panel did not grow with the messages.
  const heightAfter = (await panel.boundingBox())!.height;
  expect(Math.round(heightAfter)).toBe(Math.round(heightBefore));
  // And it fits the viewport.
  const viewport = page.viewportSize()!;
  expect(heightAfter).toBeLessThanOrEqual(viewport.height);
});
