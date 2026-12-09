import { expect, test } from "@playwright/test";

test.beforeEach(async ({ page }) => {
  await page.goto("/");
});

test("Reject saving a blank title and keep the old title", async ({ page }) => {
  await page.getByLabel("New item").fill("Book flights");
  await page.getByRole("button", { name: "Add" }).click();

  const items = page.getByRole("list", { name: "Items" });

  await items.getByRole("button", { name: "Edit Book flights" }).click();

  // Fill with whitespace-only.
  const editTitle = items.getByLabel("Edit title");
  await editTitle.fill("   ");

  await items.getByRole("button", { name: "Save" }).click();

  // Old title remains unchanged.
  await expect(items.getByRole("checkbox", { name: "Book flights" })).toHaveCount(1);
});
