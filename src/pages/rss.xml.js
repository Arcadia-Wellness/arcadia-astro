import rss from "@astrojs/rss";
import { getCollection } from "astro:content";

export async function GET(context) {
  const journal = await getCollection("journal");
  journal.sort((a, b) => b.data.pubDate.getTime() - a.data.pubDate.getTime());

  return rss({
    title: "Arcadia 沐然旅修 Journal",
    description: "Seasonal observations and nature updates from Arcadia regenerative wellness sanctuary in Muskoka.",
    site: context.site,
    items: journal.map((entry) => ({
      title: entry.data.title,
      description: entry.data.description,
      pubDate: entry.data.pubDate,
      link: `/journal/${entry.id}/`,
    })),
  });
}
