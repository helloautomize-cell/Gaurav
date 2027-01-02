import type { MetadataRoute } from "next";
import { publicSeoPages } from "@/lib/seo/pages";
import { site } from "@/lib/site";
import { abs } from "@/lib/seo/url";

/** Real photos only. AI-made illustrations are left out of the image sitemap. */
const IMAGES: Record<string, string[]> = {
  "/": [site.portrait.path],
  "/about/": [site.portrait.path],
  "/contact/": [site.portrait.path],
  "/talks/": [
    "/img/talks/delfingen-group.jpg",
    "/img/talks/delfingen-talk-1.jpg",
    "/img/talks/delfingen-talk-2.jpg",
    "/img/talks/delfingen-talk-3.jpg",
  ],
};

export default function sitemap(): MetadataRoute.Sitemap {
  return publicSeoPages.map((page) => ({
    url: abs(page.path),
    lastModified: page.dateModified,
    changeFrequency: page.changeFrequency,
    priority: page.priority,
    ...(IMAGES[page.path] ? { images: IMAGES[page.path].map(abs) } : {}),
  }));
}
