import { repositoryOnly } from "@/lib/site-mode";
import type { MetadataRoute } from "next";
import { publicOrigin } from "@/lib/seo";
import { getPublishedProjects } from "@/lib/projects";

export const dynamic = "force-dynamic";

export default function sitemap(): MetadataRoute.Sitemap {
  const origin = publicOrigin();
  if (repositoryOnly() || !origin) return [];
  return [{url:origin+"/"},...getPublishedProjects().map(({slug})=>({
    url:origin+"/proyectos/"+slug,
  }))];
}
