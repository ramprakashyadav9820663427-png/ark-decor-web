import type { MetadataRoute } from "next";
import { CATALOG } from "@/data/catalog";

const BASE_URL = "https://www.arkdecorcenter.shop";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const productUrls: MetadataRoute.Sitemap = CATALOG.map((product) => ({
    url: `${BASE_URL}/products/${product.id}`,
    lastModified: now,
    changeFrequency: "weekly",
    priority: 0.8,
  }));

  return [
    {
      url: BASE_URL,
      lastModified: now,
      changeFrequency: "daily",
      priority: 1,
    },
    ...productUrls,
  ];
}