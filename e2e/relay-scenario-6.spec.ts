import { expect, test } from "@playwright/test";

test.beforeEach(async ({ page }) => {
  await page.goto("/");
});

test("Selected filter remains selected after editing a to-do", async ({ page }) => {
  await page.getByLabel("New item").fill("Buy milk");
  await page.getByRole("button", { name: "Add" }).click();
  await page.getByRole("radio", { name: "Active" }).check();

  await page.getByRole("button", { name: "Edit Buy milk" }).click();
  await page.getByLabel("Edit title").fill("Buy oat milk");
  await page.getByRole("button", { name: "Save" }).click();

  const items = page.getByRole("list", { name: "Items" });
  await expect(page.getByRole("radio", { name: "Active" })).toBeChecked();
  await expect(items.getByText("Buy oat milk", { exact: true })).toHaveCount(1);
});
