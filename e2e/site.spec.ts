import { expect, test } from "@playwright/test";

test("production preview renders core routes without runtime errors", async ({ page }) => {
  const pageErrors: string[] = [];
  page.on("pageerror", (error) => pageErrors.push(error.message));

  await test.step("home", async () => {
    await page.goto("/", { waitUntil: "domcontentloaded" });
    await expect(page.locator("main h1")).toContainText("महाभारत");
  });

  await test.step("story index", async () => {
    await page.goto("/#/story", { waitUntil: "domcontentloaded" });
    await expect(page.locator("main h1")).toHaveText("Story");
  });

  await test.step("character index", async () => {
    await page.goto("/#/characters", { waitUntil: "domcontentloaded" });
    await expect(page.locator("main h1")).toHaveText("The People");
  });

  await test.step("play page", async () => {
    await page.goto("/#/play", { waitUntil: "domcontentloaded" });
    await expect(page.locator("main h1")).toHaveText("Play");
  });

  expect(pageErrors).toEqual([]);
});

test("the app shell reloads while offline after first visit", async ({ page, context }) => {
  await page.goto("/", { waitUntil: "load" });
  await page.evaluate(() => navigator.serviceWorker.ready);
  await page.reload({ waitUntil: "load" });
  await expect.poll(() => page.evaluate(() => Boolean(navigator.serviceWorker.controller))).toBe(true);

  await context.setOffline(true);
  await page.reload({ waitUntil: "domcontentloaded" });
  await expect(page.locator("main h1")).toContainText("महाभारत");
});
