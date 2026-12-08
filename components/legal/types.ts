import type { ReactNode } from "react";

export type LegalBlock =
  | { type: "p"; children: ReactNode }
  | { type: "ul"; items: ReactNode[] }
  | { type: "ol"; items: ReactNode[] }
  | { type: "note"; children: ReactNode }
  | { type: "table"; caption?: string; head: string[]; rows: ReactNode[][] }
  | { type: "details"; items: Array<{ q: string; a: ReactNode }> };

export type LegalSection = {
  id: string;
  num: string;
  title: string;
  plain: string;
  blocks: LegalBlock[];
};

export type LegalContent = {
  slug: string;
  path: `/${string}/`;
  eyebrow: string;
  title: string;
  heroTitle: ReactNode;
  heroText: string;
  updated: string;
  readingTime: string;
  summary: Array<{ title: string; text: string }>;
  sections: LegalSection[];
  ctaTitle: ReactNode;
  ctaText: string;
};
