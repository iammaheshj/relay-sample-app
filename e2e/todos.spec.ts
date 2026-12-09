import { expect, test } from "@playwright/test";

test.beforeEach(async ({ page }) => {
  await page.goto("/");
});

test("Add todo flow still works with styled UI", async ({ page }) => {
  await page.getByLabel("New item").fill("Pay rent");
  await page.getByRole("button", { name: "Add" }).click();
  await expect(page.getByRole("list", { name: "Items" })).toContainText("Pay rent");
  await expect(page.getByRole("status")).toHaveText("1 left to do");
});

test("Complete todo flow still works with styled UI", async ({ page }) => {
  await page.getByLabel("New item").fill("Pay rent");
  await page.getByRole("button", { name: "Add" }).click();

  const items = page.getByRole("list", { name: "Items" });
  const payRentItem = items.getByRole("listitem").filter({ hasText: "Pay rent" });
  await expect(payRentItem).toHaveCount(1);

  await payRentItem.getByRole("checkbox").check();
  await expect(page.getByRole("status")).toHaveText("0 left to do");
});

test("Delete todo flow still works with styled UI and preserves delete accessible name", async ({ page }) => {
  await page.getByLabel("New item").fill("Pay rent");
  await page.getByRole("button", { name: "Add" }).click();
  await page.getByRole("button", { name: "Delete Pay rent" }).click();
  await expect(page.getByRole("list", { name: "Items" })).not.toContainText("Pay rent");
  await expect(page.getByRole("status")).toHaveText("0 left to do");
});

test("App renders with global styles instead of inline layout styling on the main container", async ({ page }) => {
  const main = page.locator("main");
  await expect(main).toHaveCount(1);
  // If a style attribute is present at all (even empty), fail.
  await expect(main).not.toHaveAttribute("style", /.*/);
});

test("Rename a to-do successfully via Edit and Save", async ({ page }) => {
  await page.getByLabel("New item").fill("Pay rent");
  await page.getByRole("button", { name: "Add" }).click();

  await page.getByRole("button", { name: "Edit Pay rent" }).click();
  await page.getByLabel("Edit title").fill("Pay rent tomorrow");
  await page.getByRole("button", { name: "Save" }).click();

  const items = page.getByRole("list", { name: "Items" });
  await expect(items.getByText("Pay rent tomorrow", { exact: true })).toHaveCount(1);
  await expect(items.getByText("Pay rent", { exact: true })).toHaveCount(0);
});

test("Edit mode shows a labelled input for the selected to-do", async ({ page }) => {
  await page.getByLabel("New item").fill("Buy milk");
  await page.getByRole("button", { name: "Add" }).click();

  await page.getByRole("button", { name: "Edit Buy milk" }).click();

  const editTitleInput = page.getByLabel("Edit title");
  await expect(editTitleInput).toBeVisible();
  await expect(editTitleInput).toHaveAttribute("type", "text");
});

test("Reject saving a blank title and keep the old title", async ({ page }) => {
  await page.getByLabel("New item").fill("Book flights");
  await page.getByRole("button", { name: "Add" }).click();

  const items = page.getByRole("list", { name: "Items" });
  const bookFlightsItem = items.getByRole("listitem").filter({ hasText: "Book flights" });
  await expect(bookFlightsItem).toHaveCount(1);

  await page.getByRole("button", { name: "Edit Book flights" }).click();
  await page.getByLabel("Edit title").fill("   ");
  await page.getByRole("button", { name: "Save" }).click();

  await expect(bookFlightsItem.getByText("Book flights", { exact: true })).toHaveCount(1);
});
