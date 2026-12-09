import { expect, test } from "@playwright/test";

test("Shared style guide defines primary and secondary colors", async ({ page }) => {
  await page.goto("/");

  // The app sets CSS custom properties from src/styleGuide.ts.
  // Assert the required tokens exist and are set to non-empty values.
  const root = page.locator(":root");

  const primary = await root.evaluate((el) =>
    getComputedStyle(el).getPropertyValue("--color-primary"),
  );
  const secondary = await root.evaluate((el) =>
    getComputedStyle(el).getPropertyValue("--color-secondary"),
  );

  expect(primary.trim()).not.toBe("");
  expect(secondary.trim()).not.toBe("");

  // Sanity: ensure primary/secondary are not identical default placeholders.
  expect(primary.trim()).not.toBe("#000");
  expect(secondary.trim()).not.toBe("#000");
});
