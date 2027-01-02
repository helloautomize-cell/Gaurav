// Crawl the site from the home page. Usage: node automize/tools/crawl.mjs <base> <out.csv> [canonicalHost]
import { writeFileSync } from "node:fs";
const [base0, out, canon = base0] = process.argv.slice(2);
const base = base0.replace(/\/$/, "");
const UA = "Mozilla/5.0 (compatible; Googlebot/2.1; +http://www.google.com/bot.html)";
const pages = new Map(); // path -> record
const inl = new Map();
const broken = [];
const get = (u) => fetch(u, { redirect: "manual", headers: { "user-agent": UA } });
const norm = (h, from) => {
  try {
    const u = new URL(h.replace(/&amp;/g, "&"), base + from);
    if (u.origin === new URL(canon).origin) return u.pathname + u.search;
    return u.origin === new URL(base).origin ? u.pathname + u.search : null;
  } catch { return null; }
};
let level = ["/"];
pages.set("/", { depth: 0 });
const assets = new Map();
async function visit(p) {
  const r = await get(base + p), rec = pages.get(p);
  rec.status = r.status; rec.location = r.headers.get("location") ?? "";
  rec.xr = r.headers.get("x-robots-tag") ?? "";
  const type = r.headers.get("content-type") ?? "";
  if (!type.includes("html") || r.status !== 200) return [];
  const html = await r.text();
  rec.canonical = (html.match(/<link rel="canonical" href="([^"]+)"/) ?? [])[1] ?? "";
  rec.title = (html.match(/<title>([^<]*)/) ?? [])[1] ?? "";
  rec.noindex = /<meta name="robots" content="[^"]*noindex/.test(html) || /noindex/.test(rec.xr);
  const links = new Set();
  for (const m of html.replace(/<script\b.*?<\/script>/gs, "").matchAll(/<a\b[^>]*?\bhref="([^"]+)"/g)) {
    if (/^(tel:|mailto:|#|javascript:)/.test(m[1])) continue;
    const n = norm(m[1], p);
    if (n) links.add(n);
  }
  for (const m of html.matchAll(/<img\b[^>]*?\bsrc="([^"]+)"/g)) { const n = norm(m[1], p); if (n && !assets.has(n)) assets.set(n, p); }
  return [...links];
}
for (let depth = 0; level.length; depth++) {
  const next = [];
  for (let i = 0; i < level.length; i += 8) {
    await Promise.all(level.slice(i, i + 8).map(async (p) => {
      for (const l of await visit(p)) {
        if (l !== p) (inl.get(l) ?? inl.set(l, new Set()).get(l)).add(p);
        if (!pages.has(l)) { pages.set(l, { depth: depth + 1 }); next.push(l); }
      }
    }));
  }
  level = next;
}
const sm = [...(await (await get(base + "/sitemap.xml")).text()).matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => new URL(m[1]).pathname);
for (const p of sm) if (!pages.has(p)) { pages.set(p, { depth: "orphan" }); await visit(p); }
for (const [a, from] of assets) { const r = await get(base + a); if (r.status !== 200) broken.push([a, r.status, from]); }
const q = (v) => `"${String(v ?? "").replace(/"/g, '""')}"`;
const rows = [["url", "status", "depth", "inlinks", "canonical", "indexable", "in_sitemap", "title"]];
for (const [p, r] of [...pages].sort()) rows.push([canon.replace(/\/$/, "") + p, r.status, r.depth, inl.get(p)?.size ?? 0, r.canonical, r.status === 200 && !r.noindex && !!r.canonical ? "yes" : "no", sm.includes(p) ? "yes" : "no", r.title]);
writeFileSync(out, rows.map((r) => r.map(q).join(",")).join("\n") + "\n");
const all = [...pages];
console.log(JSON.stringify({
  urls: all.length, sitemap: sm.length,
  not200: all.filter(([, r]) => r.status !== 200).map(([p, r]) => [p, r.status, r.location, [...(inl.get(p) ?? [])].slice(0, 3)]),
  orphans: all.filter(([, r]) => r.depth === "orphan").map(([p]) => p),
  maxDepth: Math.max(...all.map(([, r]) => +r.depth || 0)),
  notInSitemap: all.filter(([p, r]) => r.status === 200 && r.canonical && !sm.includes(p)).map(([p]) => p),
  brokenAssets: broken,
  fewInlinks: all.filter(([p, r]) => r.canonical && (inl.get(p)?.size ?? 0) < 3).map(([p]) => [p, inl.get(p)?.size ?? 0]),
  badCanonical: all.filter(([p, r]) => r.canonical && r.canonical !== canon.replace(/\/$/, "") + p).map(([p, r]) => [p, r.canonical]).slice(0, 5),
}, null, 1));
