import type { MetadataRoute } from "next";
import { SITE } from "@/lib/site";
export const dynamic = "force-static";
export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const routes = ["", "/courses/", "/crypto-trading-course/", "/forex-trading-course/", "/technical-analysis-course/", "/trading-course-fees-pakistan/", "/our-network/"];
  return routes.map((r, i) => ({ url: SITE.url + r, lastModified: now, changeFrequency: "weekly" as const, priority: i === 0 ? 1 : 0.8 }));
}
