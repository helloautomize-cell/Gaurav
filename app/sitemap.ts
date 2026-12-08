import type { MetadataRoute } from "next";
import { publicSeoPages } from "@/lib/seo/pages";
import { abs } from "@/lib/seo/url";

export default function sitemap(): MetadataRoute.Sitemap {
  return publicSeoPages.map((page) => ({
    url: abs(page.path),
    lastModified: page.dateModified,
    changeFrequency: page.changeFrequency,
    priority: page.priority,
    images: page.kind === "legal" ? [] : [abs("/img/dr-jaswal.jpg")],
  }));
}
