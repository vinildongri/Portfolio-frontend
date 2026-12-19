import type { MetadataRoute } from "next";

import { getSiteUrl } from "@/lib/seo";

const AI_CRAWLERS = [
  "GPTBot",
  "ClaudeBot",
  "PerplexityBot",
  "OAI-SearchBot",
  "Google-Extended"
];

export default function robots(): MetadataRoute.Robots {
  const siteUrl = getSiteUrl();

  return {
    rules: [
      {
        userAgent: "*",
        allow: "/"
      },
      ...AI_CRAWLERS.map((userAgent) => ({
        userAgent,
        allow: "/"
      }))
    ],
    sitemap: `${siteUrl}/sitemap.xml`,
    host: siteUrl
  };
}
