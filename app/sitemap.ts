import type { MetadataRoute } from "next";
import { brand } from "@/config/brand";
import { RESOURCES } from "@/lib/resources";

/** When the public pages last changed meaningfully (update with them). */
const UPDATED = new Date("2026-11-09");

/** Public marketing and legal pages. */
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${brand.siteUrl}/`, lastModified: new Date("2026-12-04"), changeFrequency: "weekly", priority: 1 },
    { url: `${brand.siteUrl}/guides`, lastModified: new Date(RESOURCES.map((r) => r.updated).sort().at(-1)!), changeFrequency: "weekly", priority: 0.7 },
    ...RESOURCES.map((r) => ({ url: `${brand.siteUrl}${r.path}`, lastModified: new Date(r.updated), changeFrequency: "monthly" as const, priority: 0.8 })),
    ...["privacy", "terms", "refunds", "acceptable-use"].map((d) => ({ url: `${brand.siteUrl}/legal/${d}`, lastModified: UPDATED, changeFrequency: "monthly" as const, priority: 0.5 })),
  ];
}
