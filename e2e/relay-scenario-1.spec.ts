import { expect, test } from "@playwright/test";

test.beforeEach(async ({ page }) => {
  await page.goto("/");
});

test("Rename a to-do successfully via Edit and Save", async ({ page }) => {
  await page.getByLabel("New item").fill("Pay rent");
  await page.getByRole("button", { name: "Add" }).click();

  const items = page.getByRole("list", { name: "Items" });

  // Confirm the item exists before editing.
  await expect(items.getByRole("button", { name: "Edit Pay rent" })).toHaveCount(1);

  await items.getByRole("button", { name: "Edit Pay rent" }).click();

  // Only one item can be edited at a time, so the edit input is unambiguous.
  await page.getByLabel("Edit title").fill("Pay rent tomorrow");
  await page.getByRole("button", { name: "Save" }).click();

  // The updated title should now be present.
  await expect(items.getByRole("button", { name: "Edit Pay rent tomorrow" })).toHaveCount(1);

  // And the old title should no longer be present as an editable item.
  await expect(items.getByRole("button", { name: "Edit Pay rent" })).toHaveCount(0);
});
