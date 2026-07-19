import { NextRequest, NextResponse } from "next/server";

import { canAccessPath, getHomeRouteForRole, isPublicPath } from "@/lib/auth/roles";
import type { Role } from "@/types/auth";

const TOKEN_COOKIE = "db_token";

// Reads the role from the JWT's payload segment WITHOUT verifying the
// signature — that's fine for navigation UX only: every API call re-verifies
// the token server-side, so a tampered cookie gets 401s from the backend
// regardless of what pages it can navigate to. Returns null for anything
// malformed.
function decodeRoleFromToken(token: string): Role | null {
  try {
    const payload = token.split(".")[1];
    const json = JSON.parse(atob(payload.replace(/-/g, "+").replace(/_/g, "/")));
    return json.role === "ADMIN" || json.role === "VENDOR" || json.role === "STAFF"
      ? json.role
      : null;
  } catch {
    return null;
  }
}

export default function middleware(request: NextRequest) {
  const token = request.cookies.get(TOKEN_COOKIE)?.value;
  const role = token ? decodeRoleFromToken(token) : null;
  const { pathname } = request.nextUrl;
  const isLoginPage = pathname === "/login";

  if (!role && !isPublicPath(pathname)) {
    return NextResponse.redirect(new URL("/login", request.url));
  }

  // Logged-in users never see /login or the bare root — both go to the
  // role's home page.
  if (role && (isLoginPage || pathname === "/")) {
    return NextResponse.redirect(new URL(getHomeRouteForRole(role), request.url));
  }

  if (role && !isPublicPath(pathname) && !canAccessPath(role, pathname)) {
    return NextResponse.redirect(new URL(getHomeRouteForRole(role), request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/((?!_next|favicon.ico|sw.js|manifest.webmanifest|offline.html|icons|assets|images|logos|fonts).*)",
  ],
};
