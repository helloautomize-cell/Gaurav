/**
 * Deploy guard. These checks run while Next.js prerenders the pages, so a
 * mistake fails the build on any host before it can go live.
 */
export function assertRobotsAllowed(body: string): string {
  let agents: string[] = [];
  let inRules = false;
  for (const raw of body.split("\n")) {
    const line = raw.replace(/#.*/, "").trim();
    const split = line.indexOf(":");
    if (split < 0) continue;
    const key = line.slice(0, split).toLowerCase();
    const value = line.slice(split + 1).trim();
    if (key === "user-agent") {
      if (inRules) agents = [];
      inRules = false;
      agents.push(value.toLowerCase());
    } else if (key === "allow" || key === "disallow") {
      inRules = true;
      const blocksSite = /^\/?\*?$/.test(value) && value !== "";
      const searchBot = agents.some((agent) => agent === "*" || agent.startsWith("googlebot"));
      if (key === "disallow" && searchBot && (blocksSite || value.startsWith("/_next"))) {
        throw new Error(`SEO guard: robots.txt blocks "${value}" for ${agents.join(", ")}`);
      }
    }
  }
  return body;
}

export function assertIndexable(path: string, index: boolean): void {
  if (process.env.VERCEL_ENV === "production" && !index) {
    throw new Error(`SEO guard: ${path} would be noindex in production`);
  }
}
