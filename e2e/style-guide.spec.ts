import { expect, test } from "@playwright/test";

test("App renders with global styles instead of inline layout styling on the main container", async ({
  page,
}) => {
  await page.goto("/");

  const main = page.locator("main");
  await expect(main).toHaveCount(1);
  await expect(main).not.toHaveAttribute("style");
});
