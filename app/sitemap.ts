import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/site";
import { getPublishedWorks } from "@/lib/cms";
import { contentPath } from "@/lib/content-model";

export const revalidate = 60;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  return [
    ...["/programmes", "/resources", "/careers"].map((path) => ({ url: `${siteUrl}${path}`, changeFrequency: "weekly" as const, priority: 0.8 })),
    ...(await getPublishedWorks()).map((item) => ({ url: `${siteUrl}${contentPath(item)}`, lastModified: new Date(item.updated_at), priority: 0.7 })),
    {
      url: siteUrl,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${siteUrl}/about`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${siteUrl}/what-we-do`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${siteUrl}/what-we-offer`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${siteUrl}/how-we-work`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${siteUrl}/works`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.8,
    },
  ];
}
