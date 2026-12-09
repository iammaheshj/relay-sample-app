import { expect, test } from "@playwright/test";

test.beforeEach(async ({ page }) => {
  await page.goto("/");
});

test("Reject saving a blank title and keep the old title", async ({ page }) => {
  await page.getByLabel("New item").fill("Book flights");
  await page.getByRole("button", { name: "Add" }).click();

  await page.getByRole("button", { name: "Edit Book flights" }).click();

  const editTitle = page.getByLabel("Edit title");
  await editTitle.fill("   ");
  await page.getByRole("button", { name: "Save" }).click();

  const items = page.getByRole("list", { name: "Items" });
  await expect(items.getByText("Book flights", { exact: true })).toHaveCount(1);
});
