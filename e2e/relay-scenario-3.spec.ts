import { expect, test } from "@playwright/test";

test.beforeEach(async ({ page }) => {
  await page.goto("/");
});

test("Reject saving a blank title and keep the old title", async ({ page }) => {
  await page.getByLabel("New item").fill("Book flights");
  await page.getByRole("button", { name: "Add" }).click();

  const items = page.getByRole("list", { name: "Items" });
  const bookFlightsItem = items.getByRole("listitem").filter({ hasText: "Book flights" });
  await expect(bookFlightsItem).toHaveCount(1);

  await page.getByRole("button", { name: "Edit Book flights" }).click();

  const editTitle = page.getByLabel("Edit title");
  await expect(editTitle).toHaveValue("Book flights");
  await editTitle.fill("   ");
  await page.getByRole("button", { name: "Save" }).click();

  // Saving should be rejected, so the old title should still be shown in the list.
  await expect(bookFlightsItem.getByText("Book flights", { exact: true })).toHaveCount(1);
});
