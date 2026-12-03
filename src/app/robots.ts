import { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/api/", "/admin/"],
    },
    sitemap: "https://rameshmaharjan.info.np/sitemap.xml",
    host: "https://rameshmaharjan.info.np",
  };
}
