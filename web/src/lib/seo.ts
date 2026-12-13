import type { Metadata } from "next";

export function publicOrigin(url = process.env.SITE_URL, enabled = process.env.INDEX_PUBLIC_SITE,
  environment: string = process.env.NODE_ENV) {
  if (environment !== "production" || enabled !== "true" || !url || !URL.canParse(url)) return null;
  const site = new URL(url);
  if (site.protocol !== "https:" || !site.hostname.includes(".") || site.username ||
      site.password || site.pathname !== "/" || site.search || site.hash || site.port) return null;
  return site.origin;
}

export function pageMetadata(title:string, description:string, path:string, image = "/social", published=true): Metadata {
  const origin = published && publicOrigin();
  if (!origin) return {title, description, robots:{index:false, follow:false}};
  const url = origin+path;
  const images = [origin+image];
  return {
    title, description, robots:{index:true,follow:true},
    alternates:{canonical:url},
    openGraph:{title,description,siteName:"Smithdelrio",type:"website",locale:"es_PE",url,images},
    twitter:{card:"summary_large_image",title,description,images},
  };
}
