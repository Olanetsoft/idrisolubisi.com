import type { MetadataRoute } from "next";
import { site } from "@/data/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${site.url}/`, lastModified: new Date(), changeFrequency: "monthly", priority: 1 },
    {
      url: `${site.url}/feed`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${site.url}/speaker`,
      lastModified: new Date("2026-12-23"),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${site.url}/tools/ai-readiness`,
      lastModified: new Date("2026-10-30"),
      changeFrequency: "monthly",
      priority: 0.6,
    },
    {
      url: `${site.url}/work/swoopagent`,
      lastModified: new Date("2026-10-30"),
      changeFrequency: "yearly",
      priority: 0.6,
    },
    {
      url: `${site.url}/work/midnight-mcp`,
      lastModified: new Date("2026-12-19"),
      changeFrequency: "yearly",
      priority: 0.6,
    },
    {
      url: `${site.url}/work/agent-lookout`,
      lastModified: new Date("2026-12-19"),
      changeFrequency: "yearly",
      priority: 0.6,
    },
    {
      url: `${site.url}/how-to-create-react-app`,
      lastModified: new Date("2020-02-15"),
      changeFrequency: "yearly",
      priority: 0.3,
    },
  ];
}
