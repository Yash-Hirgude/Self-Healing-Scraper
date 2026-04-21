import Fastify from "fastify";
import { search } from "./src/services/searchService.js";
import { getMetrics } from "./src/utils/metrics.js";
import { googleStrategy } from "./src/strategies/googleStrategy.js";
import { ddgStrategy } from "./src/strategies/ddgStrategy.js";
import { apiStrategy } from "./src/strategies/apiStrategy.js";
import { getScore } from "./src/utils/metrics.js";
import "dotenv/config";

const app = Fastify();

app.get("/", async (req, reply) => {
  return { status: "ok" };
});

app.get("/search", async (req, reply) => {
  const { q } = req.query;

  if (!q) {
    return reply.status(400).send({ error: "Missing query" });
  }

  const result = await search(q);

  return {
    query: q,
    source: result.source,
    results: result.data
  };
});

app.get("/metrics", async () => {
  return getMetrics();
});

app.get("/debug/strategy", async () => {

  const strategies = [googleStrategy, ddgStrategy, apiStrategy];
  return strategies.map(s => ({
    name: s.name,
    score: getScore(s.name)
  }));
});

app.listen({ port: 3000 }, (err, address) => {
  if (err) {
    console.error(err);
    process.exit(1);
  }
  console.log(`Server running at ${address}`);
});