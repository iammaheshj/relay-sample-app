import { expect, test } from "@playwright/test";

test.beforeEach(async ({ page }) => {
  await page.goto("/");
});

test("Complete todo flow still works after styling changes", async ({ page }) => {
  await page.getByLabel("New item").fill("Pay rent");
  await page.getByRole("button", { name: "Add" }).click();

  const items = page.getByRole("list", { name: "Items" });
  const payRentItem = items.getByRole("listitem").filter({ hasText: "Pay rent" });
  await expect(payRentItem).toHaveCount(1);

  await payRentItem.getByRole("checkbox").check();
  await expect(page.getByRole("status")).toHaveText("0 left to do");
});
