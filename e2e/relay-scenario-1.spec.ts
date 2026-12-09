import { expect, test } from "@playwright/test";

test.beforeEach(async ({ page }) => {
  await page.goto("/");
});

test("Rename a to-do successfully via Edit and Save", async ({ page }) => {
  await page.getByLabel("New item").fill("Pay rent");
  await page.getByRole("button", { name: "Add" }).click();

  const items = page.getByRole("list", { name: "Items" });

  // Confirm the item exists before editing.
  const payRentItem = items.getByRole("listitem").filter({ hasText: "Pay rent" });
  await expect(payRentItem).toHaveCount(1);

  await payRentItem.getByRole("button", { name: "Edit Pay rent" }).click();
  await payRentItem.getByLabel("Edit title").fill("Pay rent tomorrow");
  await payRentItem.getByRole("button", { name: "Save" }).click();

  // The updated title should now be present.
  const payRentTomorrowItem = items.getByRole("listitem").filter({ hasText: "Pay rent tomorrow" });
  await expect(payRentTomorrowItem).toHaveCount(1);

  // And the old title should no longer be present as a visible item title.
  await expect(items).not.toContainText("Pay rent");
});
