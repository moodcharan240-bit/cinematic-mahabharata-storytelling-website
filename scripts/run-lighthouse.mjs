import { mkdir, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import lighthouse from "lighthouse";
import { launch } from "chrome-launcher";
import { chromium } from "@playwright/test";

const url = process.argv[2] ?? process.env.LIGHTHOUSE_URL;
if (!url) throw new Error("Pass the deployed site URL as an argument or set LIGHTHOUSE_URL.");

const chrome = await launch({
  chromePath: chromium.executablePath(),
  chromeFlags: ["--headless", "--no-sandbox", "--disable-dev-shm-usage"],
});

try {
  const result = await lighthouse(url, {
    port: chrome.port,
    output: "json",
    logLevel: "error",
    onlyCategories: ["performance", "accessibility", "best-practices", "seo"],
  });
  if (!result) throw new Error("Lighthouse did not return a report.");

  for (const [id, category] of Object.entries(result.lhr.categories)) {
    console.log(`${category.title}: ${Math.round((category.score ?? 0) * 100)}/100`);
  }

  const reportDir = process.env.RUNNER_TEMP ?? tmpdir();
  await mkdir(reportDir, { recursive: true });
  const reportPath = path.join(reportDir, "lighthouse-report.json");
  const report = Array.isArray(result.report) ? result.report.join("\n") : result.report;
  await writeFile(reportPath, report);
  console.log(`Full Lighthouse report: ${reportPath}`);
} finally {
  await chrome.kill();
}
