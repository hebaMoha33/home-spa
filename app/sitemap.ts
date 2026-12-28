import type { MetadataRoute } from "next";
import { SITE_URL, isPreview } from "./site-config";
import { articles } from "./blog/articles";
export default function sitemap(): MetadataRoute.Sitemap {
  if (isPreview) return [];
  return [{ url: SITE_URL + "/" }, { url: SITE_URL + "/blog" }, ...articles.map(({slug}) => ({ url: SITE_URL + "/blog/" + slug }))];
}
