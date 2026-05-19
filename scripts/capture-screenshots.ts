import { existsSync, mkdirSync } from "node:fs";
import { join } from "node:path";
import { chromium } from "playwright";

const baseUrl = process.env.SCREENSHOT_URL ?? "http://127.0.0.1:3000";
const outputDir = join(process.cwd(), "docs", "assets");

async function main() {
  if (!existsSync(outputDir)) {
    mkdirSync(outputDir, { recursive: true });
  }

  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage({ viewport: { width: 1440, height: 1100 }, deviceScaleFactor: 1 });

  await page.goto(baseUrl, { waitUntil: "networkidle" });
  await page.screenshot({ path: join(outputDir, "product-screenshot.png"), fullPage: false });

  const cards = page.locator(".artistCard").first();
  await cards.waitFor({ state: "visible" });
  await cards.screenshot({ path: join(outputDir, "artist-card-sample.png") });

  await page.setViewportSize({ width: 390, height: 920 });
  await page.goto(baseUrl, { waitUntil: "networkidle" });
  await page.screenshot({ path: join(outputDir, "mobile-screenshot.png"), fullPage: false });

  await browser.close();
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
