import { assertRobotsAllowed } from "@/lib/seo/guard";
import { SITE_URL } from "@/lib/seo/url";

const AGENTS = [
  "*",
  "Googlebot",
  "Google-Extended",
  "Bingbot",
  "OAI-SearchBot",
  "ChatGPT-User",
  "GPTBot",
  "ClaudeBot",
  "Claude-SearchBot",
  "Claude-User",
  "PerplexityBot",
  "Perplexity-User",
  "Applebot",
  "Applebot-Extended",
  "DuckAssistBot",
  "Meta-ExternalAgent",
  "Amazonbot",
  "MistralAI-User",
  "CCBot",
];

// Crawl waste only. Pages are removed from search with noindex, never here.
const DISALLOW = ["/api/", "/admin/", "/drafts/", "/thank-you/", "/*?s=", "/*?q=", "/*?filter="];

export const dynamic = "force-static";

export function GET() {
  // One group for every agent, so a named bot always gets the same rules as "*".
  const body = [
    ...AGENTS.map((agent) => `User-agent: ${agent}`),
    "Allow: /",
    ...DISALLOW.map((path) => `Disallow: ${path}`),
    "",
    `Sitemap: ${SITE_URL}/sitemap.xml`,
    "",
  ].join("\n");
  return new Response(assertRobotsAllowed(body), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
}
