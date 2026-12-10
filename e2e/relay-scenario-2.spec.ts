import { expect, test } from "@playwright/test";

test.beforeEach(async ({ page }) => {
  await page.goto("/");
});

test("A deleted user's email address can be used to create another user", async ({ page }) => {
  const usersList = page.getByRole("list", { name: "Users" });

  await page.getByLabel("Name").fill("Alex Smith");
  await page.getByLabel("Email").fill("alex@example.com");
  await page.getByRole("button", { name: "Create user" }).click();

  const alexSmithItem = usersList
    .getByRole("listitem")
    .filter({ hasText: "Alex Smith (alex@example.com)" });
  await expect(alexSmithItem).toHaveCount(1);
  await expect(alexSmithItem.getByText("Alex Smith (alex@example.com)", { exact: true })).toHaveCount(1);

  await alexSmithItem.getByRole("button", { name: "Delete Alex Smith" }).click();
  await expect(usersList.getByText("Alex Smith (alex@example.com)", { exact: true })).toHaveCount(0);

  await page.getByLabel("Name").fill("Alex Jones");
  await page.getByLabel("Email").fill("alex@example.com");
  await page.getByRole("button", { name: "Create user" }).click();

  await expect(usersList.getByText("Alex Jones (alex@example.com)", { exact: true })).toHaveCount(1);
  await expect(page.getByRole("alert")).toHaveCount(0);
});
