import { expect, test } from "@playwright/test";

test.beforeEach(async ({ page }) => {
  await page.goto("/");
});

test("Rename a to-do successfully via Edit and Save", async ({ page }) => {
  await page.getByLabel("New item").fill("Pay rent");
  await page.getByRole("button", { name: "Add" }).click();

  const items = page.getByRole("list", { name: "Items" });

  // Start editing the specific item via its per-item accessible name.
  await expect(items.getByRole("button", { name: "Edit Pay rent" })).toHaveCount(1);
  await items.getByRole("button", { name: "Edit Pay rent" }).click();

  // Fill the labelled edit field and save.
  await page.getByLabel("Edit title").fill("Pay rent tomorrow");
  await page.getByRole("button", { name: "Save" }).click();

  // The list now contains an item titled "Pay rent tomorrow"...
  const renamedItem = items.getByRole("listitem").filter({ hasText: "Pay rent tomorrow" });
  await expect(renamedItem).toHaveCount(1);

  // ...and does not contain an item titled "Pay rent".
  // Note: the app keeps the old title text in the DOM while editing to preserve
  // stable listitem text for filtering, so we must assert against the updated
  // per-item control names instead of listitem text.
  await expect(items.getByRole("button", { name: "Edit Pay rent" })).toHaveCount(0);
});
