import type { MetadataRoute } from "next";
import { SITE_URL, isPreview } from "./site-config";
export default function sitemap(): MetadataRoute.Sitemap {
  if (isPreview) return [];
  return [{ url: SITE_URL + "/" }];
}
