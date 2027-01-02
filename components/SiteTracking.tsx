"use client";

import { useEffect } from "react";
import { trackEvent } from "@/lib/track";

const pageName = () => document.title.split("|")[0].trim();

/** Adds "Page: <page name>" to a WhatsApp message so the clinic knows where the patient came from. */
function withPageName(href: string): string {
  const url = new URL(href);
  const text = (url.searchParams.get("text") ?? "Hello, I have a question for Dr Gaurav Jaswal.").replace(/\n\nPage: [^\n]*$/, "");
  url.search = `?text=${encodeURIComponent(`${text}\n\nPage: ${pageName()}`)}`;
  return url.toString();
}

/** Site-wide call, WhatsApp and booking click events. One delegated listener, no cookies. */
export default function SiteTracking() {
  useEffect(() => {
    const link = (event: Event) => (event.target as Element | null)?.closest?.<HTMLAnchorElement>("a[href]") ?? null;
    const isClinicWhatsApp = (a: HTMLAnchorElement) => a.hostname === "wa.me" && a.pathname.length > 1;

    const prepare = (event: Event) => {
      const a = link(event);
      if (a && isClinicWhatsApp(a)) a.href = withPageName(a.href);
    };
    const onClick = (event: Event) => {
      const a = link(event);
      if (!a) return;
      prepare(event);
      const label = (a.textContent ?? "").trim().slice(0, 80);
      if (a.protocol === "tel:") trackEvent("click_call", { link_url: a.getAttribute("href") ?? "", link_text: label });
      if (isClinicWhatsApp(a)) trackEvent("click_whatsapp", { link_text: label });
      if (/\bbook\b/i.test(label) || a.hash === "#book") trackEvent("book_click", { link_text: label });
    };

    document.addEventListener("pointerdown", prepare, true);
    document.addEventListener("click", onClick, true);
    return () => {
      document.removeEventListener("pointerdown", prepare, true);
      document.removeEventListener("click", onClick, true);
    };
  }, []);

  return null;
}
