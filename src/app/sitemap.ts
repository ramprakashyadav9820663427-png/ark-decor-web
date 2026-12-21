import type { MetadataRoute } from "next";
import { SHOP_CONFIG } from "@/data/products";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: SHOP_CONFIG.websiteUrl,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${SHOP_CONFIG.websiteUrl}/privacy-policy`,
      changeFrequency: "yearly",
      priority: 0.4,
    },
    {
      url: `${SHOP_CONFIG.websiteUrl}/terms`,
      changeFrequency: "yearly",
      priority: 0.4,
    },
  ];
}