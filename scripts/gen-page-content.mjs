// Rebuilds lib/seo/page-content.ts from the built HTML, so llms-full.txt always repeats the live page text.
// Run after changing page copy: npm run build && node scripts/gen-page-content.mjs && npm run build
import { readFileSync, writeFileSync } from "node:fs";

const PAGES = ["/", "/about/", "/treatments/", "/head-and-neck-cancer/", "/breast-cancer/", "/cervical-cancer/", "/lung-cancer/", "/prostate-cancer/", "/brain-tumours/", "/gi-cancers/", "/lymphoma-blood-cancers/", "/bone-palliative-radiation/", "/imrt-vmat/", "/igrt/", "/srs-sbrt/", "/brachytherapy/", "/your-treatment/", "/plan-your-visit/", "/second-opinion/", "/talks/", "/contact/"];
const ENT = { amp: "&", lt: "<", gt: ">", quot: '"', "#x27": "'", "#39": "'", nbsp: " " };

function text(html) {
  const main = html.match(/<main\b.*?<\/main>/s)[0];
  return main
    .replace(/<(script|style|svg|noscript|form|nav|canvas|button)\b.*?<\/\1>/gs, "\n")
    .replace(/<([a-z]+)\b[^>]*\b(?:aria-hidden="true"|hidden="")[^>]*>[^<]*<\/\1>/g, "")
    .replace(/<h([1-6])\b[^>]*>/g, (_, n) => `\n\n${"#".repeat(Math.min(6, +n + 1))} `)
    .replace(/<li\b[^>]*>/g, "\n- ")
    .replace(/<\/?(p|div|ul|ol|section|article|h[1-6]|summary|details|tr|br|figure|figcaption|label|a|small|dt|dd)\b[^>]*>/g, "\n")
    .replace(/<[^>]+>/g, "")
    .replace(/&([a-z]+|#\w+);/g, (m, e) => ENT[e] ?? m)
    .split("\n").map((l) => l.replace(/\*/g, "").replace(/\s+/g, " ").trim())
    .filter((l) => l && !/^(-|#+|[·.,/]|\d{1,2})$/.test(l))
    .filter((l, i, all) => l !== all[i - 1])
    .join("\n").replace(/\n(#+ )/g, "\n\n$1");
}

const out = {};
for (const path of PAGES) {
  const file = path === "/" ? "index" : path.slice(1, -1);
  out[path] = text(readFileSync(`.next/server/app/${file}.html`, "utf8"));
}
writeFileSync("lib/seo/page-content.ts", `/**\n * Plain text of the public pages, used by llms-full.txt.\n * Built from the page HTML by scripts/gen-page-content.mjs. Do not edit by hand.\n */\nexport const pageTextByPath: Record<string, string> = ${JSON.stringify(out, null, 2)};\n`);
console.log("page-content.ts:", Object.keys(out).length, "pages");
