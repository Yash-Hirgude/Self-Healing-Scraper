import { scrapeGoogle } from "../scraper/googleScraper.js";

export const googleStrategy = {
    name: "google",

    async execute(query) {
        const results = await scrapeGoogle(query);

        if (!results || results.error || results.length === 0) {
            return { success: false };
        }

        return {
            success: true,
            source: "google",
            data: results
        };
    }
};