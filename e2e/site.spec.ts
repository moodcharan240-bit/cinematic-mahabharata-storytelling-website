import { expect, test } from "@playwright/test";

test("production site serves key pages without runtime errors", async ({ page }) => {
  const pageErrors: string[] = [];
  page.on("pageerror", (error) => pageErrors.push(error.message));

  await page.goto("/");
  await expect(page.getByRole("heading", { name: "महाभारत" })).toBeVisible();

  await page.goto("/#/story");
  await expect(page.getByRole("heading", { name: "Story" })).toBeVisible();

  await page.goto("/#/characters");
  await expect(page.getByRole("heading", { name: "The People" })).toBeVisible();

  await page.goto("/#/play");
  await expect(page.getByRole("heading", { name: "Play" })).toBeVisible();

  expect(pageErrors).toEqual([]);
});
