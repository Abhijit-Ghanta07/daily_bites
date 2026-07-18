"use client";

import { useAuthStore } from "@/services/store/auth-store";
import type { Role } from "@/types/auth";

// The current session's role, or null while the session is still hydrating
// (treat null as "most restrictive" when gating UI).
export function useRole(): Role | null {
  return useAuthStore((state) => state.user?.role ?? null);
}
