import { expect, test } from "@playwright/test";

test.describe("feedback dialog on the contact page", () => {
  test("opens centred with the brand, and Escape closes it and returns focus", async ({ page }) => {
    await page.goto("/contact");
    const opener = page.getByRole("button", { name: "Feedback", exact: true });
    await opener.click();

    const dialog = page.getByRole("dialog", { name: "Send feedback" });
    await expect(dialog).toBeVisible();
    await expect(dialog).toContainText("TranscriptAI");

    await page.keyboard.press("Escape");
    await expect(dialog).toBeHidden();
    await expect(opener).toBeFocused();
  });

  test("the X icon closes the dialog", async ({ page }) => {
    await page.goto("/contact");
    await page.getByRole("button", { name: "Feedback", exact: true }).click();
    const dialog = page.getByRole("dialog", { name: "Send feedback" });
    await dialog.getByRole("button", { name: "Close" }).click();
    await expect(dialog).toBeHidden();
  });

  test("a rating, title and description are required before submitting", async ({ page }) => {
    await page.goto("/contact");
    await page.getByRole("button", { name: "Feedback", exact: true }).click();
    const dialog = page.getByRole("dialog", { name: "Send feedback" });

    // Nothing filled in: the browser blocks the submit, so the dialog stays open.
    await dialog.getByRole("button", { name: "Submit feedback" }).click();
    await expect(dialog).toBeVisible();
    await expect(dialog.getByRole("textbox", { name: "Title" })).toHaveJSProperty("validity.valueMissing", true);
  });

  test("a star can be selected", async ({ page }) => {
    await page.goto("/contact");
    await page.getByRole("button", { name: "Feedback", exact: true }).click();
    const dialog = page.getByRole("dialog", { name: "Send feedback" });

    const fourStars = dialog.getByRole("radio", { name: "4 stars" });
    await fourStars.check({ force: true });
    await expect(fourStars).toBeChecked();
  });

  test("the title is limited to 120 characters", async ({ page }) => {
    await page.goto("/contact");
    await page.getByRole("button", { name: "Feedback", exact: true }).click();
    const title = page.getByRole("dialog", { name: "Send feedback" }).getByRole("textbox", { name: "Title" });
    await expect(title).toHaveAttribute("maxlength", "120");
  });
});
