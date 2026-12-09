import { expect, test } from "@playwright/test";

test.beforeEach(async ({ page }) => {
  await page.goto("/");
});

test("Add todo flow still works after styling changes", async ({ page }) => {
  await page.getByLabel("New item").fill("Pay rent");
  await page.getByRole("button", { name: "Add" }).click();

  const items = page.getByRole("list", { name: "Items" });
  await expect(items).toContainText("Pay rent");
  await expect(page.getByRole("status")).toHaveText("1 left to do");
});
