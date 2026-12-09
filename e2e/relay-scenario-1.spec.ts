import { expect, test } from "@playwright/test";

test.beforeEach(async ({ page }) => {
  await page.goto("/");
});

test("Rename a to-do successfully via Edit and Save", async ({ page }) => {
  await page.getByLabel("New item").fill("Pay rent");
  await page.getByRole("button", { name: "Add" }).click();

  await page.getByRole("button", { name: "Edit Pay rent" }).click();

  const editTitle = page.getByLabel("Edit title");
  await expect(editTitle).toHaveValue("Pay rent");
  await editTitle.fill("Pay rent tomorrow");

  await page.getByRole("button", { name: "Save" }).click();

  const items = page.getByRole("list", { name: "Items" });
  await expect(items.getByText("Pay rent tomorrow", { exact: true })).toHaveCount(1);
  await expect(items.getByText("Pay rent", { exact: true })).toHaveCount(0);
});
