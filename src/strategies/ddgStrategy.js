import { fallbackScrape } from "../scraper/fallbackScraper.js";

export const ddgStrategy = {
    name: "duckduckgo",

    async execute(query) {
        const results = await fallbackScrape(query);

        if (!results || results.length === 0) {
            return { success: false };
        }

        return {
            success: true,
            source: "duckduckgo",
            data: results
        };
    }
};