import { expect, test } from "@playwright/test";

test.beforeEach(async ({ page }) => {
  await page.goto("/");
});

test("Active-item counter counts all active to-dos rather than only visible to-dos", async ({ page }) => {
  await page.getByLabel("New item").fill("Buy milk");
  await page.getByRole("button", { name: "Add" }).click();
  await page.getByLabel("New item").fill("Pay bill");
  await page.getByRole("button", { name: "Add" }).click();

  const items = page.getByRole("list", { name: "Items" });
  await items.getByRole("listitem").filter({ hasText: "Pay bill" }).getByRole("checkbox").check();
  await page.getByRole("radio", { name: "Completed" }).check();

  await expect(page.getByRole("status")).toHaveText("1 left to do");
});
