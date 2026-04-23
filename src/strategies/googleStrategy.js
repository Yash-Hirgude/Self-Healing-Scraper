import { retry } from "../utils/retry.js";
import { scrapeGoogle } from "../scraper/googleScraper.js";

export const googleStrategy = {
  name: "google",

  async execute(query) {
    try {
      const results = await retry(() => scrapeGoogle(query), 3, 1000);

      if (!results || results.length === 0) {
        return { success: false };
      }

      return {
        success: true,
        source: "google",
        data: results
      };

    } catch (err) {
      console.log("Google failed after retries");
      return { success: false };
    }
  }
};