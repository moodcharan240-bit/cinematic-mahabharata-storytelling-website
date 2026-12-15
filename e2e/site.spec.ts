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

test("language selection updates navigation and chapter summaries", async ({ page }) => {
  const languages = [
    { label: "हिन्दी", nav: "कथा", heading: "आदि पर्व", text: "राजा शान्तनु", code: "hi" },
    { label: "తెలుగు", nav: "కథ", heading: "ఆది పర్వము", text: "శంతనుడు మొదట", code: "te" },
  ];

  for (const lang of languages) {
    await page.goto("/");
    await page.getByRole("button", { name: "Display settings" }).click();
    await page.getByRole("button", { name: lang.label }).click();
    await expect(page.getByRole("button", { name: lang.label })).toHaveAttribute("aria-pressed", "true");
    await expect(page.getByRole("link", { name: lang.nav, exact: true })).toBeVisible();

    await page.goto("/#/story/adi");
    await expect(page.locator("header h2")).toHaveText(lang.heading);
    await page.getByRole("tab", { name: "Quick Summary" }).click();
    const summary = page.locator("article p[lang]");
    await expect(summary).toHaveAttribute("lang", lang.code);
    await expect(summary).toContainText(lang.text);
    await expect(page.locator("article")).toContainText("awaiting native-speaker review");
  }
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
