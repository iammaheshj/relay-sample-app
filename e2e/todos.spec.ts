import { expect, test } from "@playwright/test";

test.beforeEach(async ({ page }) => {
  await page.goto("/");
});

test("All is selected by default and shows all to-dos", async ({ page }) => {
  await page.getByLabel("New item").fill("Buy milk");
  await page.getByRole("button", { name: "Add" }).click();

  await page.getByLabel("New item").fill("Pay bill");
  await page.getByRole("button", { name: "Add" }).click();

  const items = page.getByRole("list", { name: "Items" });
  const payBillItem = items.getByRole("listitem").filter({ hasText: "Pay bill" });
  await payBillItem.getByRole("checkbox").check();

  await expect(page.getByRole("radio", { name: "All" })).toBeChecked();
  await expect(items).toContainText("Buy milk");
  await expect(items).toContainText("Pay bill");
});

test("Active filter shows only active to-dos", async ({ page }) => {
  await page.getByLabel("New item").fill("Buy milk");
  await page.getByRole("button", { name: "Add" }).click();

  await page.getByLabel("New item").fill("Pay bill");
  await page.getByRole("button", { name: "Add" }).click();

  const items = page.getByRole("list", { name: "Items" });
  const payBillItem = items.getByRole("listitem").filter({ hasText: "Pay bill" });
  await payBillItem.getByRole("checkbox").check();

  await page.getByRole("radio", { name: "Active" }).check();

  await expect(page.getByRole("radio", { name: "Active" })).toBeChecked();
  await expect(items).toContainText("Buy milk");
  await expect(items).not.toContainText("Pay bill");
});

test("Completed filter shows only completed to-dos", async ({ page }) => {
  await page.getByLabel("New item").fill("Buy milk");
  await page.getByRole("button", { name: "Add" }).click();

  await page.getByLabel("New item").fill("Pay bill");
  await page.getByRole("button", { name: "Add" }).click();

  const items = page.getByRole("list", { name: "Items" });
  const payBillItem = items.getByRole("listitem").filter({ hasText: "Pay bill" });
  await payBillItem.getByRole("checkbox").check();

  await page.getByRole("radio", { name: "Completed" }).check();

  await expect(page.getByRole("radio", { name: "Completed" })).toBeChecked();
  await expect(items).not.toContainText("Buy milk");
  await expect(items).toContainText("Pay bill");
});

test("Active-item counter counts all active to-dos rather than only visible to-dos", async ({ page }) => {
  await page.getByLabel("New item").fill("Buy milk");
  await page.getByRole("button", { name: "Add" }).click();

  await page.getByLabel("New item").fill("Pay bill");
  await page.getByRole("button", { name: "Add" }).click();

  const items = page.getByRole("list", { name: "Items" });
  const payBillItem = items.getByRole("listitem").filter({ hasText: "Pay bill" });
  await payBillItem.getByRole("checkbox").check();

  await page.getByRole("radio", { name: "Completed" }).check();
  await expect(page.getByRole("status")).toHaveText("1 left to do");
});

test("Selected filter remains selected after adding a to-do", async ({ page }) => {
  await page.getByLabel("New item").fill("Pay bill");
  await page.getByRole("button", { name: "Add" }).click();

  const items = page.getByRole("list", { name: "Items" });
  const payBillItem = items.getByRole("listitem").filter({ hasText: "Pay bill" });
  await payBillItem.getByRole("checkbox").check();

  await page.getByRole("radio", { name: "Completed" }).check();
  await expect(page.getByRole("radio", { name: "Completed" })).toBeChecked();

  await page.getByLabel("New item").fill("Buy milk");
  await page.getByRole("button", { name: "Add" }).click();

  await expect(page.getByRole("radio", { name: "Completed" })).toBeChecked();
  await expect(items).toContainText("Pay bill");
  await expect(items).not.toContainText("Buy milk");
});

test("Selected filter remains selected after editing a to-do", async ({ page }) => {
  await page.getByLabel("New item").fill("Buy milk");
  await page.getByRole("button", { name: "Add" }).click();

  await page.getByRole("radio", { name: "Active" }).check();

  await page.getByRole("button", { name: "Edit Buy milk" }).click();
  await page.getByLabel("Edit title").fill("Buy oat milk");
  await page.getByRole("button", { name: "Save" }).click();

  const items = page.getByRole("list", { name: "Items" });
  await expect(page.getByRole("radio", { name: "Active" })).toBeChecked();
  await expect(items.getByText("Buy oat milk", { exact: true })).toHaveCount(1);
});

test("Selected filter remains selected after completing a to-do", async ({ page }) => {
  await page.getByLabel("New item").fill("Buy milk");
  await page.getByRole("button", { name: "Add" }).click();

  await page.getByRole("radio", { name: "Active" }).check();
  await expect(page.getByRole("radio", { name: "Active" })).toBeChecked();

  const items = page.getByRole("list", { name: "Items" });
  const buyMilkItem = items.getByRole("listitem").filter({ hasText: "Buy milk" });
  await expect(buyMilkItem).toHaveCount(1);
  await buyMilkItem.getByRole("checkbox").click();

  await expect(page.getByRole("radio", { name: "Active" })).toBeChecked();
  await expect(items).not.toContainText("Buy milk");
  await expect(page.getByRole("status")).toHaveText("0 left to do");
});

test("Keyboard user can select a filter", async ({ page }) => {
  await page.getByLabel("New item").fill("Buy milk");
  await page.getByRole("button", { name: "Add" }).click();

  await page.getByLabel("New item").fill("Pay bill");
  await page.getByRole("button", { name: "Add" }).click();

  const items = page.getByRole("list", { name: "Items" });
  const payBillItem = items.getByRole("listitem").filter({ hasText: "Pay bill" });
  await payBillItem.getByRole("checkbox").check();

  const active = page.getByRole("radio", { name: "Active" });
  await active.focus();
  await page.keyboard.press("Space");

  await expect(active).toBeChecked();
  await expect(items).toContainText("Buy milk");
  await expect(items).not.toContainText("Pay bill");
});

test("Screen reader exposes filter names and selection state", async ({ page }) => {
  const filterGroup = page.getByRole("group", { name: "Show" });
  await expect(filterGroup.getByRole("radio", { name: "All" })).toHaveCount(1);
  await expect(filterGroup.getByRole("radio", { name: "Active" })).toHaveCount(1);
  await expect(filterGroup.getByRole("radio", { name: "Completed" })).toHaveCount(1);

  await expect(filterGroup.getByRole("radio", { name: "All" })).toBeChecked();
});

test("A message is shown when the selected filter has no matching to-dos", async ({ page }) => {
  await page.getByLabel("New item").fill("Buy milk");
  await page.getByRole("button", { name: "Add" }).click();

  await page.getByRole("radio", { name: "Completed" }).check();

  const items = page.getByRole("list", { name: "Items" });
  await expect(items.getByRole("listitem")).toHaveCount(0);
  await expect(page.getByText("No completed to-dos.")).toHaveCount(1);
});

// Existing regression tests for the styled UI and core flows.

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

  await page.getByRole("button", { name: "Edit Book flights" }).click();
  await page.getByLabel("Edit title").fill("   ");
  await page.getByRole("button", { name: "Save" }).click();

  const items = page.getByRole("list", { name: "Items" });
  const bookFlightsItem = items.getByRole("listitem").filter({ hasText: "Book flights" });
  await expect(bookFlightsItem).toHaveCount(1);
  await expect(bookFlightsItem.getByText("Book flights", { exact: true })).toHaveCount(1);
});
