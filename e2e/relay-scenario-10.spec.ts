import { expect, test } from "@playwright/test";

test.beforeEach(async ({ page }) => {
  await page.goto("/");
});

test("A message is shown when the selected filter has no matching to-dos", async ({ page }) => {
  await page.getByLabel("New item").fill("Buy milk");
  await page.getByRole("button", { name: "Add" }).click();
  await page.getByRole("radio", { name: "Completed" }).check();

  const items = page.getByRole("list", { name: "Items" });
  await expect(items.getByRole("listitem")).toHaveCount(0);
  await expect(page.getByText("No completed to-dos.", { exact: true })).toHaveCount(1);
});
