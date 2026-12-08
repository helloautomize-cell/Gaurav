import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo/metadata";
import LegalPage from "@/components/legal/LegalPage";
import accessibility from "@/components/legal/pages/accessibility";
import "../legal.css";

export const metadata: Metadata = pageMetadata("/accessibility/");

export default function Page() {
  return <LegalPage content={accessibility} />;
}
