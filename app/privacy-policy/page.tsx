import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo/metadata";
import LegalPage from "@/components/legal/LegalPage";
import privacy from "@/components/legal/pages/privacy";
import "../legal.css";

export const metadata: Metadata = pageMetadata("/privacy-policy/");

export default function Page() {
  return <LegalPage content={privacy} />;
}
