/** Canonical absolute URL helpers. The apex domain is the canonical host. */
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://drgauravjaswal.com"
).replace(/\/$/, "");

export function abs(path = "/"): string {
  return `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;
}
