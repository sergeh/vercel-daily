import { type NextRequest, NextResponse } from "next/server";
import { SUBSCRIPTION_COOKIE } from "./lib/constants";

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const hasToken = Boolean(request.cookies.get(SUBSCRIPTION_COOKIE)?.value);
  const isPreview =
    pathname.split("/").length === 4 && pathname.endsWith("/preview");

  // Send subscribed readers on a preview URL back to the article URL.
  if (isPreview) {
    if (hasToken) {
      const url = request.nextUrl.clone();
      url.pathname = pathname.slice(0, -"/preview".length);
      return NextResponse.redirect(url);
    }
    return NextResponse.next();
  }

  // Optimistic check: route unsubscribed GET requests to the cached paywall page.
  // POST requests (Server Actions) pass through so subscribing unlocks immediately.
  if (request.method === "GET" && !hasToken) {
    const url = request.nextUrl.clone();
    url.pathname = `${pathname}/preview`;
    return NextResponse.rewrite(url);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/articles/:slug", "/articles/:slug/preview"],
};
