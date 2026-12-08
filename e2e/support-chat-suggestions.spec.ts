import { expect, test } from "@playwright/test";

test("a starter question is sent when clicked", async ({ page }) => {
  await page.goto("/contact");
  await page.getByRole("button", { name: /Chat with/ }).click();
  const panel = page.getByRole("dialog", { name: "Support chat" });

  const question = "I'm a student. How do I understand a long video quickly?";
  await panel.getByRole("button", { name: question }).click();

  await expect(panel.getByText(question, { exact: true })).toBeVisible();
  // Once the customer has written, the starter questions go away.
  await expect(panel.getByRole("button", { name: question })).toBeHidden();
});
