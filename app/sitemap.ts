
import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://www.sage3d.si";

  const pages = [
    "",
    "/en",
    "/sl",
    "/en/about",
    "/sl/about",
    "/en/contact",
    "/sl/contact",
    "/en/custom-3d-printing",
    "/sl/custom-3d-printing",
    "/en/shipping-returns",
    "/sl/shipping-returns",
  ];

  return pages.map((page) => ({
    url: `${baseUrl}${page}`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: page === "" || page === "/en" || page === "/sl" ? 1 : 0.7,
  }));
}
