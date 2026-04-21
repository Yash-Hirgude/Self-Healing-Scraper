import axios from "axios";

export async function apiFallback(query) {
  try {
    const { data } = await axios.post(
      "https://google.serper.dev/search",
      { q: query },
      {
        headers: {
          "X-API-KEY": process.env.SERPER_API_KEY,
          "Content-Type": "application/json"
        }
      }
    );

    const results = data.organic?.map(item => ({
      title: item.title,
      link: item.link,
      snippet: item.snippet
    })) || [];

    return results;

  } catch (err) {
    console.error("API fallback failed:", err.message);
    return [];
  }
}