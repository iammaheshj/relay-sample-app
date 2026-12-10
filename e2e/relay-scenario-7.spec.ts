import { expect, test } from "@playwright/test";

test.beforeEach(async ({ page }) => {
  await page.goto("/");
});

test("Selected filter remains selected after completing a to-do", async ({ page }) => {
  await page.getByLabel("New item").fill("Buy milk");
  await page.getByRole("button", { name: "Add" }).click();
  await page.getByRole("radio", { name: "Active" }).check();

  const items = page.getByRole("list", { name: "Items" });
  await items.getByRole("listitem").filter({ hasText: "Buy milk" }).getByRole("checkbox").check();

  await expect(page.getByRole("radio", { name: "Active" })).toBeChecked();
  await expect(items.getByText("Buy milk", { exact: true })).toHaveCount(0);
  await expect(page.getByRole("status")).toHaveText("0 left to do");
});
