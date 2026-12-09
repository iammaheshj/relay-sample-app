import { expect, test } from "@playwright/test";

test.beforeEach(async ({ page }) => {
  await page.goto("/");
});

test("Delete todo flow still works and delete button accessible name is preserved", async ({ page }) => {
  await page.getByLabel("New item").fill("Pay rent");
  await page.getByRole("button", { name: "Add" }).click();

  // Ensure we have exactly one matching todo item before deleting.
  const items = page.getByRole("list", { name: "Items" });
  const payRentItem = items.getByRole("listitem").filter({ hasText: "Pay rent" });
  await expect(payRentItem).toHaveCount(1);

  // The delete button must preserve the accessible name pattern `Delete <title>`.
  await payRentItem.getByRole("button", { name: "Delete Pay rent" }).click();

  await expect(items).not.toContainText("Pay rent");
  await expect(page.getByRole("status")).toHaveText("0 left to do");
});
