import { googleStrategy } from "../strategies/googleStrategy.js";
import { ddgStrategy } from "../strategies/ddgStrategy.js";
import { apiStrategy } from "../strategies/apiStrategy.js";
import { recordMetric, getSuccessRate } from "../utils/metrics.js";
import { getScore } from "../utils/metrics.js";

const strategies = [googleStrategy, ddgStrategy, apiStrategy];

function getOrderedStrategies() {
    return [...strategies].sort((a, b) => {
      return getScore(b.name) - getScore(a.name);
    });
  }
  
export async function search(query) {
    const orderedStrategies = getOrderedStrategies();

    for (const strategy of orderedStrategies) {
        console.log(`Trying ${strategy.name}...`);

        const start = Date.now();

        const result = await strategy.execute(query);

        const timeTaken = Date.now() - start;

        recordMetric(strategy.name, result.success, timeTaken);

        if (result.success) {
            console.log(`Success from ${strategy.name}`);
            return result;
        }

        console.log(`${strategy.name} failed`);
    }

    return {
        source: null,
        data: []
    };
}