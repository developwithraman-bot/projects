import type { MetadataRoute } from "next";

const siteUrl = "https://projects.aurelle.workers.dev";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/", disallow: ["/cart", "/checkout", "/account"] },
    sitemap: `${siteUrl}/sitemap.xml`,
    host: siteUrl
  };
}
