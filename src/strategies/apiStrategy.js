import { apiFallback } from "../scraper/apiFallback.js";

export const apiStrategy = {
    name: "serper",

    async execute(query) {
        const results = await apiFallback(query);

        if (!results || results.length === 0) {
            return { success: false };
        }

        return {
            success: true,
            source: "serper",
            data: results
        };
    }
};