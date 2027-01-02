/**
 * Canonical absolute URL helpers.
 * The live production host is the canonical host. When the clinic's own domain
 * is connected to the Vercel project, set NEXT_PUBLIC_SITE_URL to that domain
 * and every canonical, sitemap, schema and llms.txt URL follows it.
 */
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://gaurav-topaz-three.vercel.app"
).replace(/\/$/, "");

export const SITE_HOST = new URL(SITE_URL).host;

export function abs(path = "/"): string {
  return `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;
}
