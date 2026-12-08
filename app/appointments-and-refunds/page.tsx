import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo/metadata";
import LegalPage from "@/components/legal/LegalPage";
import appointmentsRefunds from "@/components/legal/pages/appointments-refunds";
import "../legal.css";

export const metadata: Metadata = pageMetadata("/appointments-and-refunds/");

export default function Page() {
  return <LegalPage content={appointmentsRefunds} />;
}
