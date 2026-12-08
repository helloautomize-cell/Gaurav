import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo/metadata";
import LegalPage from "@/components/legal/LegalPage";
import medicalDisclaimer from "@/components/legal/pages/medical-disclaimer";
import "../legal.css";

export const metadata: Metadata = pageMetadata("/medical-disclaimer/");

export default function Page() {
  return <LegalPage content={medicalDisclaimer} />;
}
