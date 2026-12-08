import { SITE_URL } from "@/lib/seo/url";

const agents = [
  "*",
  "Googlebot",
  "Googlebot-Image",
  "Bingbot",
  "DuckDuckBot",
  "Applebot",
  "Applebot-Extended",
  "Google-Extended",
  "GPTBot",
  "OAI-SearchBot",
  "ChatGPT-User",
  "ClaudeBot",
  "Claude-User",
  "Claude-SearchBot",
  "PerplexityBot",
  "Perplexity-User",
  "Meta-ExternalAgent",
  "Meta-ExternalFetcher",
  "CCBot",
  "Amazonbot",
  "Bytespider",
  "AI2Bot",
  "Diffbot",
  "FacebookBot",
  "YouBot",
  "MistralAI-User",
  "Cohere-ai",
];

export function GET() {
  const body = `${agents.map((agent) => `User-agent: ${agent}\nAllow: /`).join("\n\n")}

Sitemap: ${SITE_URL}/sitemap.xml

# Machine-readable site guides for AI crawlers and answer engines
# ${SITE_URL}/llms.txt
# ${SITE_URL}/llms-full.txt
`;
  return new Response(body, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
}
