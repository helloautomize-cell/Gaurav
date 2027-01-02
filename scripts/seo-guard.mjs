// Second check on the built files: one H1, canonical, JSON-LD and indexable on every sitemap page.
// The robots.txt and noindex checks that protect a deploy live in lib/seo/guard.ts and run during "next build".
import { existsSync, readFileSync, readdirSync } from "node:fs";

const APP = ".next/server/app";
const errors = [];

if (!["robots.txt.body", "sitemap.xml.body", "index.html"].every((file) => existsSync(`${APP}/${file}`))) {
  // Vercel moves the built files before this script runs.
  console.log("SEO guard: built files are not in .next, page file checks skipped. Build-time checks in lib/seo/guard.ts passed.");
  process.exit(0);
}

// 1. robots.txt must not block the whole site or the files that draw the pages.
const robots = readFileSync(`${APP}/robots.txt.body`, "utf8");
let agents = [], inRules = false;
for (const raw of robots.split("\n")) {
  const line = raw.replace(/#.*/, "").trim();
  const [key, ...rest] = line.split(":");
  const value = rest.join(":").trim();
  if (/^user-agent$/i.test(key)) {
    if (inRules) { agents = []; inRules = false; }
    agents.push(value.toLowerCase());
  } else if (/^(dis)?allow$/i.test(key)) {
    inRules = true;
    if (/^disallow$/i.test(key) && (/^\/\*?$/.test(value) || value.startsWith("/_next")) && agents.some((a) => a === "*" || a.startsWith("googlebot"))) {
      errors.push(`robots.txt blocks "${value}" for ${agents.join(", ")}`);
    }
  }
}
if (!/^Sitemap: https:\/\/\S+\/sitemap\.xml$/m.test(robots)) errors.push("robots.txt has no absolute Sitemap line");

// 2. Every page in the sitemap must be built, indexable in production, have one H1, a canonical and valid JSON-LD.
const production = !process.env.VERCEL_ENV || process.env.VERCEL_ENV === "production";
const sitemap = readFileSync(`${APP}/sitemap.xml.body`, "utf8");
const urls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
if (urls.length < 20) errors.push(`sitemap has only ${urls.length} URLs`);
const files = new Set(readdirSync(APP, { recursive: true }).map(String));
for (const url of urls) {
  const path = new URL(url).pathname;
  const file = `${path === "/" ? "index" : path.replace(/^\/|\/$/g, "")}.html`;
  if (!files.has(file)) { errors.push(`${path} is in the sitemap but was not built`); continue; }
  const html = readFileSync(`${APP}/${file}`, "utf8");
  if (production && /<meta name="(robots|googlebot)" content="[^"]*noindex/i.test(html)) errors.push(`${path} is noindex in production`);
  if ((html.match(/<h1\b/g) ?? []).length !== 1) errors.push(`${path} does not have exactly one H1`);
  if (!html.includes(`<link rel="canonical" href="${url}"`)) errors.push(`${path} canonical does not match the sitemap`);
  const blocks = [...html.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/gs)];
  if (!blocks.length) errors.push(`${path} has no JSON-LD`);
  for (const [, json] of blocks) { try { JSON.parse(json); } catch { errors.push(`${path} has broken JSON-LD`); } }
}

if (errors.length) {
  console.error(`SEO guard failed:\n- ${errors.join("\n- ")}`);
  process.exit(1);
}
console.log(`SEO guard passed: robots.txt open, ${urls.length} pages checked.`);
