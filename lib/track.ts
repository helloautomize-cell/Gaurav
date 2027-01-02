/** Event names used on the site: click_call, click_whatsapp, book_click, form_submit. */
export type TrackEventName = "click_call" | "click_whatsapp" | "book_click" | "form_submit";

type TrackWindow = Window & {
  dataLayer?: unknown[];
  gtag?: (command: "event", name: string, params: Record<string, string>) => void;
};

/** Sends one event through gtag when it is present, otherwise to the dataLayer. Never include patient details. */
export function trackEvent(name: TrackEventName, params: Record<string, string> = {}) {
  const w = window as TrackWindow;
  const payload = { page_path: window.location.pathname, ...params };
  if (typeof w.gtag === "function") {
    w.gtag("event", name, payload);
    return;
  }
  (w.dataLayer ??= []).push({ event: name, ...payload });
}
