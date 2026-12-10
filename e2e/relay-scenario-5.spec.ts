import { expect, test } from "@playwright/test";

test.beforeEach(async ({ page }) => {
  await page.goto("/");
});

test("Selected filter remains selected after adding a to-do", async ({ page }) => {
  await page.getByLabel("New item").fill("Pay bill");
  await page.getByRole("button", { name: "Add" }).click();

  const items = page.getByRole("list", { name: "Items" });
  await items.getByRole("listitem").filter({ hasText: "Pay bill" }).getByRole("checkbox").check();
  await page.getByRole("radio", { name: "Completed" }).check();

  await page.getByLabel("New item").fill("Buy milk");
  await page.getByRole("button", { name: "Add" }).click();

  await expect(page.getByRole("radio", { name: "Completed" })).toBeChecked();
  await expect(items.getByText("Pay bill", { exact: true })).toHaveCount(1);
  await expect(items.getByText("Buy milk", { exact: true })).toHaveCount(0);
});
