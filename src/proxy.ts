import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const PANEL = /^\/(panel|print)(\/|$)/;
const LEGACY = /^\/shidbar(\/|$)/;

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  if (LEGACY.test(pathname)) {
    const url = request.nextUrl.clone();
    const next = pathname.replace(/^\/shidbar/, "") || "/";
    url.pathname = next.startsWith("/") ? next : `/${next}`;
    return NextResponse.redirect(url);
  }
  if (PANEL.test(pathname) && !request.cookies.get("sb_session")) {
    const url = request.nextUrl.clone();
    url.pathname = "/login";
    url.searchParams.set("next", pathname);
    return NextResponse.redirect(url);
  }
  const response = NextResponse.next();
  response.headers.set("X-Content-Type-Options", "nosniff");
  response.headers.set("Referrer-Policy", "strict-origin-when-cross-origin");
  response.headers.set("X-Frame-Options", "DENY");
  response.headers.set("Permissions-Policy", "camera=(self), microphone=(), geolocation=(self)");
  return response;
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|health|.*\\.(?:svg|png|jpg|jpeg|gif|webp|mp4|webm|mov)$).*)"],
};
