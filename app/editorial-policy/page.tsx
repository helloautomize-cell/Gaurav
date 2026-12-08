import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo/metadata";
import LegalPage from "@/components/legal/LegalPage";
import editorialPolicy from "@/components/legal/pages/editorial-policy";
import "../legal.css";

export const metadata: Metadata = pageMetadata("/editorial-policy/");

export default function Page() {
  return <LegalPage content={editorialPolicy} />;
}
