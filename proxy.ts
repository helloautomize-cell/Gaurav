import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";
import { SITE_URL } from "./lib/seo/url";

/**
 * Canonical-host enforcement for production. Preview deployments remain untouched;
 * the production Vercel hostname and www host redirect to the apex canonical domain.
 */
export function proxy(req: NextRequest) {
  const host = (req.headers.get("host") ?? "").toLowerCase();
  const canonicalHost = new URL(SITE_URL).host;
  const shouldRedirect =
    process.env.VERCEL_ENV === "production" &&
    (host.endsWith(".vercel.app") || host === `www.${canonicalHost}`);

  if (shouldRedirect) {
    const url = new URL(`${req.nextUrl.pathname}${req.nextUrl.search}`, SITE_URL);
    return NextResponse.redirect(url, 308);
  }
}

export const config = {
  // Static assets are excluded, but robots.txt, sitemap.xml and llms text files
  // intentionally remain covered so production aliases canonicalise there too.
  matcher: ["/((?!_next/|.*\\.(?:png|jpg|jpeg|webp|avif|svg|ico|css|js|map|woff|woff2)).*)"],
};
