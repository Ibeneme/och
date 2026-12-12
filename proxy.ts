import { NextResponse, type NextRequest } from "next/server";

const LOCALE_SEGMENT_RE = /^\/([a-z]{2}(?:-[a-z]{2})?)(\/.*)?$/;

/**
 * Locale routing + Admin route pass-through.
 *   /admin, /admin/... -> served directly (Admin CMS, no locale prefix)
 *   /en, /en/...       -> 308 redirect to canonical un-prefixed English URL
 *   /<locale>/...      -> served as-is for any ISO language code (es, fr, de, ar, pt-br, etc.)
 *   everything else    -> rewritten internally to /en/... (English, URL unchanged)
 */
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (pathname === "/admin" || pathname.startsWith("/admin/")) {
    return NextResponse.next();
  }

  if (pathname === "/en" || pathname.startsWith("/en/")) {
    const url = request.nextUrl.clone();
    url.pathname = pathname.slice(3) || "/";
    return NextResponse.redirect(url, 308);
  }

  const match = pathname.match(LOCALE_SEGMENT_RE);
  if (match && match[1] !== "en") {
    return NextResponse.next();
  }

  const url = request.nextUrl.clone();
  url.pathname = `/en${pathname === "/" ? "" : pathname}`;
  return NextResponse.rewrite(url);
}

export const config = {
  // Skip Next internals, API routes, Admin CMS, SEO files, and static assets.
  matcher: [
    "/((?!api|admin|_next|_vercel|robots\\.txt|sitemap\\.xml|.*\\..*).*)",
  ],
};
