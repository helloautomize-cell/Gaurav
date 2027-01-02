import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";
import { SITE_HOST, SITE_URL } from "./lib/seo/url";

/** Second production address of the same project. Always sent to the canonical host. */
const PRODUCTION_ALIASES = new Set(["gaurav-automize4.vercel.app"]);

/**
 * One canonical host:
 * - the www twin and known production aliases redirect to it;
 * - any other *.vercel.app address (previews, old deployments) is served with noindex.
 */
export function proxy(req: NextRequest) {
  const host = (req.headers.get("host") ?? "").toLowerCase();
  if (host === SITE_HOST) return NextResponse.next();

  const isProduction = process.env.VERCEL_ENV === "production";
  if (isProduction && (host === `www.${SITE_HOST}` || PRODUCTION_ALIASES.has(host))) {
    return NextResponse.redirect(new URL(`${req.nextUrl.pathname}${req.nextUrl.search}`, SITE_URL), 308);
  }

  const res = NextResponse.next();
  if (host.endsWith(".vercel.app")) res.headers.set("X-Robots-Tag", "noindex");
  return res;
}

export const config = {
  // Static assets are excluded. robots.txt, sitemap.xml and the llms text files stay covered.
  matcher: ["/((?!_next/|.*\\.(?:png|jpg|jpeg|webp|avif|svg|ico|css|js|map|woff|woff2|mp4)).*)"],
};
