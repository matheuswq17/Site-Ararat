import type { MetadataRoute } from "next";
import { ORIGEM_OFICIAL, PRODUCAO } from "@/lib/ararat/ambiente";

export default function robots(): MetadataRoute.Robots {
  if (!PRODUCAO) return { rules: { userAgent: "*", disallow: "/" } };
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: ORIGEM_OFICIAL + "/sitemap.xml",
  };
}
