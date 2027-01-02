import type { Metadata } from "next";
import { site } from "../site";
import { assertIndexable } from "./guard";
import { isIndexable } from "./indexing";
import { getSeoPage, type SeoPage } from "./pages";
import { abs } from "./url";

const DESC_MAX = 165;

function cleanText(text: string): string {
  return text.replace(/\s+/g, " ").trim();
}

/** Keep descriptions concise without cutting a word where possible. */
export function fitDescription(text: string): string {
  const clean = cleanText(text);
  if (clean.length <= DESC_MAX) return clean;
  return clean.slice(0, DESC_MAX - 1).replace(/\s+\S*$/, "").trim() + "…";
}

function robots() {
  return isIndexable
    ? {
        index: true,
        follow: true,
        "max-snippet": -1,
        "max-image-preview": "large" as const,
        "max-video-preview": -1,
      }
    : {
        index: false,
        follow: false,
      };
}

export function metadataForPage(page: SeoPage): Metadata {
  assertIndexable(page.path, isIndexable);
  const description = fitDescription(page.description);
  const articleTypes = new Set(["condition", "technique", "guide", "service"]);
  const type = articleTypes.has(page.kind) ? "article" : "website";
  const [ogKicker, ogTitle, ogSubtitle] = page.og ?? [
    "Radiation oncology, Pune",
    page.title.split("|")[0].trim(),
    description,
  ];
  const ogQuery = new URLSearchParams({
    kicker: ogKicker,
    title: ogTitle,
    subtitle: ogSubtitle,
  }).toString();
  const ogImage = page.kind === "about" ? {
    url: abs(site.portrait.path),
    width: site.portrait.width,
    height: site.portrait.height,
    alt: site.portrait.alt,
  } : {
    url: `/og.png?${ogQuery}`,
    width: 1200,
    height: 630,
    alt: `${page.title} | ${site.brand}`,
  };
  return {
    title: page.title,
    description,
    keywords: page.keywords,
    authors: [{ name: site.doctorFull, url: "/about/" }],
    creator: site.doctorFull,
    publisher: site.brand,
    alternates: {
      canonical: page.path,
      languages: {
        "en-IN": page.path,
        "x-default": page.path,
      },
    },
    robots: robots(),
    openGraph: {
      type,
      locale: "en_IN",
      url: abs(page.path),
      siteName: site.brand,
      images: [ogImage],
      title: page.title,
      description,
      ...(type === "article"
        ? {
            publishedTime: page.datePublished ?? page.dateModified,
            modifiedTime: page.dateModified,
            authors: [abs("/about/")],
            section: page.kind === "condition" ? "Cancer treatment" : "Radiation oncology",
          }
        : {}),
    },
    twitter: {
      card: "summary_large_image",
      images: [ogImage.url],
      title: page.title,
      description,
    },
    category: "healthcare",
    other: {
      "geo.region": "IN-MH",
      "geo.placename": "Talegaon Dabhade, Pune, Maharashtra, India",
      "geo.position": `${site.geo.latitude};${site.geo.longitude}`,
      ICBM: `${site.geo.latitude}, ${site.geo.longitude}`,
    },
  };
}

export function pageMetadata(path: string): Metadata {
  return metadataForPage(getSeoPage(path));
}
