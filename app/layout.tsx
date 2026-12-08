import type { Metadata, Viewport } from "next";
import { Instrument_Serif, Instrument_Sans, JetBrains_Mono, Mrs_Saint_Delafield } from "next/font/google";
import "./globals.css";
import { site } from "@/lib/site";
import { isIndexable } from "@/lib/seo/indexing";
import { SITE_URL } from "@/lib/seo/url";

const serif = Instrument_Serif({ subsets: ["latin"], weight: "400", style: ["normal", "italic"], variable: "--font-is", display: "swap" });
const sans = Instrument_Sans({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--font-isans", display: "swap" });
const mono = JetBrains_Mono({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-jbm", display: "swap", preload: false });
const signature = Mrs_Saint_Delafield({ subsets: ["latin"], weight: "400", variable: "--font-msd", display: "swap", preload: false });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: "Dr Gaurav Jaswal, Radiation Oncologist in Pune", template: "%s" },
  description:
    "Radiation therapy explained in plain words by Dr Gaurav Jaswal, MD Radiation Oncology, at TGH Onco-Life Cancer Centre, Talegaon Dabhade and Wagholi, Pune.",
  applicationName: site.brand,
  category: "healthcare",
  alternates: {
    canonical: "/",
    languages: {
      "en-IN": "/",
      "x-default": "/",
    },
  },
  robots: isIndexable
    ? {
        index: true,
        follow: true,
        "max-snippet": -1,
        "max-image-preview": "large",
        "max-video-preview": -1,
      }
    : { index: false, follow: false },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: SITE_URL,
    siteName: site.brand,
    title: "Dr Gaurav Jaswal, Radiation Oncologist in Pune",
    description:
      "Radiation therapy explained in plain words by Dr Gaurav Jaswal, MD Radiation Oncology, at TGH Onco-Life Cancer Centre, Talegaon Dabhade and Wagholi, Pune.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Dr Gaurav Jaswal, Radiation Oncologist in Pune",
    description:
      "Radiation therapy explained in plain words by Dr Gaurav Jaswal, MD Radiation Oncology, at TGH Onco-Life Cancer Centre, Talegaon Dabhade and Wagholi, Pune.",
  },
  verification: process.env.NEXT_PUBLIC_GSC_VERIFICATION
    ? { google: process.env.NEXT_PUBLIC_GSC_VERIFICATION }
    : undefined,
};

export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#F8F5EF" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" className={`${serif.variable} ${sans.variable} ${mono.variable} ${signature.variable}`} suppressHydrationWarning>
      <body>{children}</body>
    </html>
  );
}
