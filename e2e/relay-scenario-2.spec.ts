import { expect, test } from "@playwright/test";

test.beforeEach(async ({ page }) => {
  await page.goto("/");
});

test("Edit mode shows a labelled input for the selected to-do", async ({ page }) => {
  await page.getByLabel("New item").fill("Buy milk");
  await page.getByRole("button", { name: "Add" }).click();

  const items = page.getByRole("list", { name: "Items" });

  await items.getByRole("button", { name: "Edit Buy milk" }).click();

  // The acceptance criterion is specifically a text input discoverable by label.
  const editTitle = page.getByRole("textbox", { name: "Edit title" });
  await expect(editTitle).toHaveCount(1);
  await expect(editTitle).toBeVisible();
});
