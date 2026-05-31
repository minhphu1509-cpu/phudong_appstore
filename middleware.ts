import { NextRequest, NextResponse } from "next/server";

function normalizeHost(value: string) {
  return value.split(":")[0].toLowerCase();
}

function isHostAllowed(host: string, allowedHosts: string[]) {
  const normalizedHost = normalizeHost(host);
  return allowedHosts.some((allowedHost) => {
    const normalizedAllowedHost = normalizeHost(allowedHost.trim());
    if (!normalizedAllowedHost) return false;
    if (normalizedAllowedHost.startsWith("*.")) {
      return normalizedHost.endsWith(normalizedAllowedHost.slice(1));
    }
    if (normalizedAllowedHost.startsWith(".")) {
      return normalizedHost.endsWith(normalizedAllowedHost);
    }
    return normalizedHost === normalizedAllowedHost;
  });
}

export function middleware(request: NextRequest) {
  const isAdmin = request.nextUrl.pathname.startsWith("/admin");
  const isAdminApi = request.nextUrl.pathname.startsWith("/api/admin");
  const isAdminAuth = request.nextUrl.pathname.startsWith("/api/auth/google");
  const isLogin = request.nextUrl.pathname === "/admin/login";
  const adminAllowedHosts = (process.env.ADMIN_ALLOWED_HOSTS ?? "")
    .split(",")
    .map((host) => host.trim())
    .filter(Boolean);

  if ((isAdmin || isAdminApi || isAdminAuth) && adminAllowedHosts.length) {
    const host = request.headers.get("host") ?? "";
    if (!isHostAllowed(host, adminAllowedHosts)) {
      return new NextResponse("Not found", {
        status: 404,
        headers: {
          "x-robots-tag": "noindex, nofollow"
        }
      });
    }
  }

  if (isAdmin && !isLogin && !request.cookies.get("phudong_session")) {
    return NextResponse.redirect(new URL("/admin/login", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/admin/:path*", "/api/admin/:path*", "/api/auth/google", "/api/auth/google/:path*"]
};
