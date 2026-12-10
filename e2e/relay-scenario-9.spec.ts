import { expect, test } from "@playwright/test";

test.beforeEach(async ({ page }) => {
  await page.goto("/");
});

test("Screen reader exposes filter names and selection state", async ({ page }) => {
  const filters = page.getByRole("group", { name: "Show" });
  const all = filters.getByRole("radio", { name: "All" });
  const active = filters.getByRole("radio", { name: "Active" });
  const completed = filters.getByRole("radio", { name: "Completed" });

  await expect(filters).toHaveCount(1);
  await expect(all).toHaveCount(1);
  await expect(active).toHaveCount(1);
  await expect(completed).toHaveCount(1);
  await expect(all).toBeChecked();
  await expect(active).not.toBeChecked();
  await expect(completed).not.toBeChecked();
});
