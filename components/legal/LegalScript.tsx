"use client";

import { useEffect } from "react";
import { createRuntime } from "@/lib/runtime";

function run() {
  const rt = createRuntime();
  const document = rt.doc;
  const addEventListener = rt.onWindow;
  const requestAnimationFrame = rt.raf;

  try {
    document.documentElement.classList.add("js");

    const tA = document.querySelector<HTMLButtonElement>("#tA");
    const tB = document.querySelector<HTMLButtonElement>("#tB");
    const setSize = (big: boolean) => {
      document.documentElement.classList.toggle("big", big);
      tA?.setAttribute("aria-pressed", String(!big));
      tB?.setAttribute("aria-pressed", String(big));
    };
    if (tA && tB) {
      tA.onclick = () => setSize(false);
      tB.onclick = () => setSize(true);
    }

    document.querySelectorAll<HTMLButtonElement>("[data-print]").forEach((button) => {
      button.onclick = () => window.print();
    });

    const reveals = Array.from(document.querySelectorAll<HTMLElement>(".rv"));
    if (reveals.length) {
      const rio = new rt.IO((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in");
            rio.unobserve(entry.target);
          }
        });
      }, { rootMargin: "0px 0px -8% 0px" });
      reveals.forEach((el) => rio.observe(el));
    }

    const sections = Array.from(document.querySelectorAll<HTMLElement>(".lawsec[id]"));
    const tocLinks = Array.from(document.querySelectorAll<HTMLAnchorElement>(".ltoc a[data-toc]"));
    if (sections.length && tocLinks.length) {
      const activate = (id: string) => {
        tocLinks.forEach((link) => link.classList.toggle("act", link.dataset.toc === id));
      };
      activate(sections[0].id);
      const tio = new rt.IO((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) activate((entry.target as HTMLElement).id);
        });
      }, { rootMargin: "-18% 0px -68% 0px", threshold: 0 });
      sections.forEach((section) => tio.observe(section));
    }

    const prog = document.querySelector<HTMLElement>("#prog");
    const header = document.querySelector<HTMLElement>("#hdr");
    const dock = document.querySelector<HTMLElement>("#dock");
    const hero = document.querySelector<HTMLElement>("#hero");
    let ticking = false;
    const frame = () => {
      ticking = false;
      const de = document.documentElement;
      const y = de.scrollTop;
      const vh = window.innerHeight;
      if (prog) prog.style.transform = `scaleX(${y / Math.max(1, de.scrollHeight - vh)})`;
      header?.classList.toggle("s", y > 30);
      if (dock && hero) dock.classList.toggle("show", y > hero.offsetHeight * 0.45);
    };
    addEventListener("scroll", () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(frame);
      }
    }, { passive: true });
    addEventListener("resize", frame);
    frame();

    const dd = document.querySelector<HTMLElement>(".dd");
    const ddButton = dd?.querySelector<HTMLButtonElement>(".ddb");
    const sheet = document.querySelector<HTMLElement>("#msheet");
    const menuButton = document.querySelector<HTMLButtonElement>("#mm");
    if (dd && ddButton) {
      let closeTimer = 0;
      const setOpen = (open: boolean) => {
        dd.classList.toggle("open", open);
        ddButton.setAttribute("aria-expanded", String(open));
      };
      ddButton.onclick = () => setOpen(!dd.classList.contains("open"));
      if (window.matchMedia("(pointer:fine)").matches) {
        dd.addEventListener("pointerenter", () => {
          window.clearTimeout(closeTimer);
          setOpen(true);
        });
        dd.addEventListener("pointerleave", () => {
          closeTimer = window.setTimeout(() => setOpen(false), 180);
        });
      }
      document.addEventListener("click", (event) => {
        if (!dd.contains(event.target as Node)) setOpen(false);
      });
    }
    if (sheet && menuButton) {
      const close = sheet.querySelector<HTMLButtonElement>(".x");
      menuButton.onclick = () => {
        sheet.classList.add("open");
        close?.focus();
      };
      if (close) close.onclick = () => {
        sheet.classList.remove("open");
        menuButton.focus();
      };
      document.addEventListener("keydown", (event) => {
        if (event.key === "Escape") sheet.classList.remove("open");
      });
    }
  } catch (error) {
    console.error(error);
  }

  return rt.cleanup;
}

export default function LegalScript() {
  useEffect(() => run(), []);
  return null;
}
