import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const PANEL = /^\/shidbar\/(panel|print)(\/|$)/;
const SHIDBAR = /^\/shidbar(\/|$)/;
const API = /^\/api\/v1\/shidbar(\/|$)/;
const SHARED = /^\/(_next|favicon|health)(\/|$)/;
const EASYBAR_PORT = "5500";

function isShidbar(pathname: string) {
  return SHIDBAR.test(pathname) || API.test(pathname);
}

function isShared(pathname: string) {
  return SHARED.test(pathname) || /\.[a-z0-9]+$/i.test(pathname);
}

function hostnameOf(request: NextRequest) {
  const raw = request.headers.get("x-forwarded-host") || request.headers.get("host") || request.nextUrl.host;
  const host = raw.split(",")[0]?.trim() || "127.0.0.1";
  if (host.startsWith("[")) return host.slice(0, host.indexOf("]") + 1);
  return host.split(":")[0] || "127.0.0.1";
}

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  if (pathname === "/") {
    const url = request.nextUrl.clone();
    url.pathname = "/shidbar";
    return NextResponse.redirect(url);
  }
  if (!isShidbar(pathname) && !isShared(pathname)) {
    return NextResponse.redirect(new URL(`${pathname}${request.nextUrl.search}`, `http://${hostnameOf(request)}:${EASYBAR_PORT}`));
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
