import { ROUTES } from "@/lib/routes";
import type { Role } from "@/types/auth";

// Where each role lands after login (and where they're bounced back to when
// they hit a page their role can't access). Admins land on their console;
// vendors and staff land on their own dashboards.
export function getHomeRouteForRole(role: Role | null | undefined): string {
  if (role === "ADMIN") return ROUTES.ADMIN.USERS;
  if (role === "STAFF") return ROUTES.STAFF.DASHBOARD;
  return ROUTES.VENDOR.DASHBOARD;
}

/**
 * UX-level route access per role — trivially prefix-based now that the app
 * tree is organized by role. This drives middleware redirects only; real
 * enforcement lives in the backend's authorize() middleware, which re-checks
 * the role on every API call.
 *
 * Admins may also browse the vendor tree ("see and set up meal plans,
 * deliveries, etc. for the vendor") — the vendor pages are the shared
 * management surface.
 */
export function canAccessPath(role: Role, pathname: string): boolean {
  // Admins have every privilege — they can browse any role's tree.
  if (role === "ADMIN") return true;
  if (pathname.startsWith("/vendor")) return role === "VENDOR";
  if (pathname.startsWith("/staff")) return role === "STAFF";
  return false;
}

// Routes that need no session and aren't gated by canAccessPath — the login
// screen and the legal/help pages linked from its footer.
const PUBLIC_PATHS: string[] = [ROUTES.AUTH.LOGIN, ...Object.values(ROUTES.LEGAL)];

export function isPublicPath(pathname: string): boolean {
  return PUBLIC_PATHS.includes(pathname);
}

/**
 * The role-appropriate flavor of the routes shared by every role
 * (dashboard/customers/deliveries/profile). Staff get their own tree;
 * vendors — and admins browsing the shared management surface — get the
 * vendor tree.
 */
export function getCommonRoutesForRole(role: Role | null | undefined) {
  return role === "STAFF" ? ROUTES.STAFF : ROUTES.VENDOR;
}
