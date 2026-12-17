import type { MetadataRoute } from "next";
import { siteUrl } from "@/domains/marketing/seo";

export default function robots(): MetadataRoute.Robots {
  const base = siteUrl();
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/*/bookmarks", "/*/calendars", "/*/dev", "/*/dev/"],
      },
      {
        userAgent: "GPTBot",
        allow: ["/", "/llms.txt", "/en", "/ar", "/ja", "/de"],
        disallow: ["/*/bookmarks", "/*/dev", "/*/dev/"],
      },
      {
        userAgent: "ChatGPT-User",
        allow: ["/", "/llms.txt", "/en", "/ar"],
        disallow: ["/*/bookmarks", "/*/dev", "/*/dev/"],
      },
      {
        userAgent: "PerplexityBot",
        allow: ["/", "/llms.txt", "/en", "/ar"],
        disallow: ["/*/bookmarks", "/*/dev", "/*/dev/"],
      },
    ],
    sitemap: `${base}/sitemap.xml`,
  };
}
