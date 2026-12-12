import type { MetadataRoute } from "next";
import { getProyek } from "@/db/queries";
import { siteUrl } from "@/lib/site";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const projects = await getProyek().catch(() => []);
  const now = new Date();

  return [
    { url: `${siteUrl}/`, lastModified: now, changeFrequency: "monthly", priority: 1 },
    { url: `${siteUrl}/technology`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${siteUrl}/creative`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${siteUrl}/technology/contact`, lastModified: now, changeFrequency: "yearly", priority: 0.5 },
    { url: `${siteUrl}/creative/contact`, lastModified: now, changeFrequency: "yearly", priority: 0.5 },
    ...projects.map((p) => ({
      url: `${siteUrl}/technology/projects/${p.slug}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ];
}
