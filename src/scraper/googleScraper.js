import { chromium } from "playwright";
import { isCaptcha } from "./detector.js";

export async function scrapeGoogle(query) {
  const browser = await chromium.launch({
    headless: false
  });

  const context = await browser.newContext({
    userAgent: getRandomUserAgent()
  });

  const page = await context.newPage();

  try {
    await page.goto(`https://www.google.com/search?q=${encodeURIComponent(query)}`, {
      waitUntil: "domcontentloaded"
    });

    // small delay to avoid bot detection
    await page.waitForTimeout(2000);

    // detecting if the captcha appeared on the page.
    const content = await page.content();
    if (isCaptcha(content)) {
      console.log("CAPTCHA detected!");
      return { error: "CAPTCHA_DETECTED" };
    }

    // await page.screenshot({ path: "debug.png", fullPage: true });

    const results = await page.$$eval("div.g", (nodes) =>
      nodes.map((node) => ({
        title: node.querySelector("h3")?.innerText,
        link: node.querySelector("a")?.href,
        snippet: node.querySelector(".VwiC3b")?.innerText
      }))
    );

    return results.filter(r => r.title && r.link);

  } catch (err) {
    console.error("Scraping error:", err);
    return [];
  } finally {
    await browser.close();
  }
}