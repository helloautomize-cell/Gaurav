import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo/metadata";
import LegalPage from "@/components/legal/LegalPage";
import patientRights from "@/components/legal/pages/patient-rights";
import "../legal.css";

export const metadata: Metadata = pageMetadata("/patient-rights/");

export default function Page() {
  return <LegalPage content={patientRights} />;
}
