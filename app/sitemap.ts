import type { MetadataRoute } from "next";
import { products, siteUrl } from "@/lib/site";

// Served at /sitemap.xml. New products are added automatically.
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: siteUrl, changeFrequency: "weekly", priority: 1 },
    { url: `${siteUrl}/products`, changeFrequency: "weekly", priority: 0.9 },
    ...products.map((p) => ({
      url: `${siteUrl}/products/${p.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.8,
      images: [`${siteUrl}${p.image}`],
    })),
    { url: `${siteUrl}/about`, changeFrequency: "yearly", priority: 0.6 },
    { url: `${siteUrl}/contact`, changeFrequency: "yearly", priority: 0.7 },
  ];
}
