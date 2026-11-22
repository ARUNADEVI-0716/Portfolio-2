import type { MetadataRoute } from "next";
import { projects } from "@/data/portfolio";
import { siteUrl } from "@/lib/site-url";
export default function sitemap():MetadataRoute.Sitemap {
  return siteUrl ? [{url:siteUrl},...projects.map(project=>({url:`${siteUrl}/projects/${project.slug}`}))] : [];
}
