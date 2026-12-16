import type { MetadataRoute } from "next";
import { footerNav, mainNav, site } from "@/data/site";
import { tracks } from "@/data/taxonomy";
import { content } from "@/lib/repositories";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const talents = (await content.listTalents()).filter((t) => !t.isDemo).map((t) => `/talents/${t.slug}`);
  return [...new Set([...mainNav, ...footerNav].map((n) => n.href)), ...tracks.map((t) => `/tracks/${t.slug}`), ...talents].map((path) => ({ url: new URL(path, site.url).href }));
}
