import axios from "axios";
import { load } from "cheerio";

export async function fallbackScrape(query) {
  const url = `https://html.duckduckgo.com/html/?q=${encodeURIComponent(query)}`;

  const { data } = await axios.get(url);

  console.log(data.includes("result__a"));
  console.log(data.includes("result__snippet"));

  const $ = load(data);

  const results = [];

  $(".result").each((_, el) => {
    results.push({
      title: $(el).find(".result__title").text(),
      link: $(el).find("a.result__a").attr("href"),
      snippet: $(el).find(".result__snippet").text()
    });
  });

  return results;
}