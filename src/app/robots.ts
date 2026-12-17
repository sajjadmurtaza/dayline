import type { MetadataRoute } from "next";
import { siteUrl } from "@/domains/marketing/seo";

export default function robots(): MetadataRoute.Robots {
  const base = siteUrl();
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
      },
      {
        userAgent: "GPTBot",
        allow: ["/", "/llms.txt", "/en", "/ar", "/ja", "/de"],
      },
      {
        userAgent: "ChatGPT-User",
        allow: ["/", "/llms.txt", "/en", "/ar"],
      },
      {
        userAgent: "PerplexityBot",
        allow: ["/", "/llms.txt", "/en", "/ar"],
      },
    ],
    sitemap: `${base}/sitemap.xml`,
  };
}
