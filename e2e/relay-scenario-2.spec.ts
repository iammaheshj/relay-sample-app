import { expect, test } from "@playwright/test";

test.beforeEach(async ({ page }) => {
  await page.goto("/");
});

test("Main app container does not use inline layout styling", async ({ page }) => {
  const main = page.locator("main.app");
  await expect(main).toHaveCount(1);

  // Requirement: layout styling must not be implemented with a React inline style attribute.
  // If a style attribute exists at all (even empty), fail.
  await expect(main).not.toHaveAttribute("style", /.*/);
});
