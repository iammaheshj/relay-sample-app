import { expect, test } from "@playwright/test";

test.beforeEach(async ({ page }) => {
  await page.goto("/");
});

test("All is selected by default and shows all to-dos", async ({ page }) => {
  await page.getByLabel("New item").fill("Buy milk");
  await page.getByRole("button", { name: "Add" }).click();
  await page.getByLabel("New item").fill("Pay bill");
  await page.getByRole("button", { name: "Add" }).click();

  const items = page.getByRole("list", { name: "Items" });
  const payBill = items.getByRole("listitem").filter({ hasText: "Pay bill" });
  await payBill.getByRole("checkbox").check();

  await expect(page.getByRole("radio", { name: "All" })).toBeChecked();
  await expect(items.getByText("Buy milk", { exact: true })).toHaveCount(1);
  await expect(items.getByText("Pay bill", { exact: true })).toHaveCount(1);
});
