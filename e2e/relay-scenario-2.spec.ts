import { expect, test } from "@playwright/test";

test.beforeEach(async ({ page }) => {
  await page.goto("/");
});

test("Edit mode shows a labelled input for the selected to-do", async ({ page }) => {
  await page.getByLabel("New item").fill("Buy milk");
  await page.getByRole("button", { name: "Add" }).click();

  await page.getByRole("button", { name: "Edit Buy milk" }).click();

  const editTitle = page.getByLabel("Edit title");
  await expect(editTitle).toBeVisible();
  await expect(editTitle).toHaveAttribute("type", "text");
  await expect(editTitle).toHaveValue("Buy milk");
});
