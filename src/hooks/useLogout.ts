"use client";

import { useQueryClient } from "@tanstack/react-query";
import { useRouter } from "next/navigation";

import { ROUTES } from "@/lib/routes";
import { useAuthStore } from "@/services/store/auth-store";

export function useLogout() {
  const router = useRouter();
  const queryClient = useQueryClient();
  const clearSession = useAuthStore((state) => state.clearSession);

  return function logout() {
    clearSession();
    // Drop all cached server data so the next login starts fresh.
    queryClient.clear();
    router.push(ROUTES.AUTH.LOGIN);
  };
}
