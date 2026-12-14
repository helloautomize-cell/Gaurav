"use client";

import { useEffect } from "react";

/**
 * Keeps the wide Treatments dropdown inside the viewport while preserving its
 * centered position whenever there is enough room.
 */
export default function NavDropdownPosition() {
  useEffect(() => {
    const dd = document.querySelector<HTMLElement>(".dd");
    const panel = dd?.querySelector<HTMLElement>(".ddp");
    if (!dd || !panel) return;

    const position = () => {
      if (window.innerWidth <= 1180) {
        dd.style.removeProperty("--dd-shift");
        return;
      }

      const rect = dd.getBoundingClientRect();
      const panelWidth = panel.getBoundingClientRect().width || Math.min(880, window.innerWidth * 0.92);
      const gutter = 16;
      const center = rect.left + rect.width / 2;
      const naturalLeft = center - panelWidth / 2;
      const maxLeft = Math.max(gutter, window.innerWidth - panelWidth - gutter);
      const visibleLeft = Math.min(Math.max(naturalLeft, gutter), maxLeft);
      dd.style.setProperty("--dd-shift", `${Math.round(visibleLeft - naturalLeft)}px`);
    };

    position();
    document.fonts?.ready.then(position).catch(() => {});
    window.addEventListener("resize", position);
    document.addEventListener("click", position, true);

    return () => {
      window.removeEventListener("resize", position);
      document.removeEventListener("click", position, true);
    };
  }, []);

  return null;
}
