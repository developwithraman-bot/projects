import type { MetadataRoute } from "next";
import { products } from "./lib/catalog";

const siteUrl = "https://projects.aurelle.workers.dev";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: siteUrl, changeFrequency: "weekly", priority: 1 },
    { url: `${siteUrl}/shop`, changeFrequency: "weekly", priority: 0.9 },
    ...products.filter(product => product.trending).map(product => ({
      url: `${siteUrl}/products/${product.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.7
    }))
  ];
}
