import { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/api/", "/admin/"],
    },
    sitemap: "https://ramesh0.com.np/sitemap.xml",
    host: "https://ramesh0.com.np",
  };
}
