import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const PANEL = /^\/shidbar\/(panel|print)(\/|$)/;
const SHIDBAR = /^\/shidbar(\/|$)/;
const API = /^\/api\/v1\/shidbar(\/|$)/;
const SHARED = /^\/(_next|favicon|health)(\/|$)/;

function isShidbar(pathname: string) {
  return SHIDBAR.test(pathname) || API.test(pathname);
}

function isShared(pathname: string) {
  return SHARED.test(pathname) || /\.[a-z0-9]+$/i.test(pathname);
}

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  if (pathname === "/" || (!isShidbar(pathname) && !isShared(pathname))) {
    const url = request.nextUrl.clone();
    url.pathname = "/shidbar";
    url.search = "";
    return NextResponse.redirect(url);
  }
  if (PANEL.test(pathname) && !request.cookies.get("sb_session")) {
    const url = request.nextUrl.clone();
    url.pathname = "/shidbar/login";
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
