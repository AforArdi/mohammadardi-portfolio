import type { MetadataRoute } from "next";
export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: "https://mohammadardi.site", changeFrequency: "monthly", priority: 1 }];
}
