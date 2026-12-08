import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo/metadata";
import LegalPage from "@/components/legal/LegalPage";
import terms from "@/components/legal/pages/terms";
import "../legal.css";

export const metadata: Metadata = pageMetadata("/terms/");

export default function Page() {
  return <LegalPage content={terms} />;
}
