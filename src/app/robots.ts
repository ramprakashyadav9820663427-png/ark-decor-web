import type { MetadataRoute } from "next";
import { SHOP_CONFIG } from "@/data/products";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: `${SHOP_CONFIG.websiteUrl}/sitemap.xml`,
  };
}