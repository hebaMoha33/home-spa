import type { MetadataRoute } from "next";
import { SITE_URL, isPreview } from "./site-config";
export default function robots(): MetadataRoute.Robots {
  if (isPreview) return { rules: { userAgent: "*", disallow: "/" } };
  return { rules: { userAgent: "*", allow: "/", disallow: ["/api/", "/admin/","/admin"] }, sitemap: SITE_URL + "/sitemap.xml" };
}
