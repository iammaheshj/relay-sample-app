import { expect, test } from "@playwright/test";

test.beforeEach(async ({ page }) => {
  await page.goto("/");
});

test("Rename a to-do successfully via Edit and Save", async ({ page }) => {
  await page.getByLabel("New item").fill("Pay rent");
  await page.getByRole("button", { name: "Add" }).click();

  const items = page.getByRole("list", { name: "Items" });

  // Start editing the specific item via its per-item accessible button name.
  await items.getByRole("button", { name: "Edit Pay rent" }).click();

  // Fill the labelled edit field.
  await items.getByLabel("Edit title").fill("Pay rent tomorrow");

  // Save the change.
  await items.getByRole("button", { name: "Save" }).click();

  // Observable result: the list contains the new titled item and not the old one.
  await expect(items.getByRole("checkbox", { name: "Pay rent tomorrow" })).toHaveCount(1);
  await expect(items.getByRole("checkbox", { name: "Pay rent" })).toHaveCount(0);
});
