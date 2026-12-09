import { expect, test } from "@playwright/test";

test.beforeEach(async ({ page }) => {
  await page.goto("/");
});

test("Reject saving a blank title and keep the old title", async ({ page }) => {
  await page.getByLabel("New item").fill("Book flights");
  await page.getByRole("button", { name: "Add" }).click();

  const items = page.getByRole("list", { name: "Items" });

  await items.getByRole("button", { name: "Edit Book flights" }).click();

  // Enter whitespace-only and attempt to save.
  const editTitle = page.getByRole("textbox", { name: "Edit title" });
  await editTitle.fill("   ");
  await page.getByRole("button", { name: "Save" }).click();

  // The old title remains unchanged.
  const bookFlightsItem = items.getByRole("listitem").filter({ hasText: "Book flights" });
  await expect(bookFlightsItem).toHaveCount(1);
});
