"use client";

import { useQuery } from "@tanstack/react-query";
import { useEffect } from "react";

import { getToken } from "@/lib/auth/token";
import { queryKeys } from "@/lib/query-keys";
import { authApi, unwrap } from "@/services/interceptor";
import type { AuthUser } from "@/types/auth";
import { useAuthStore } from "@/services/store/auth-store";

const checkSession = () => unwrap<AuthUser>(authApi.get("/auth/check"));

// Hydrates the logged-in user's display data (name/email in TopHeader, etc.)
// on a fresh page load. Access control itself is middleware's job — by the
// time this mounts, the presence of the token cookie has already been
// verified, so a 401 here just means a stale/expired token and authApi's
// response interceptor handles the redirect to /login.
export function AuthProvider({ children }: { children: React.ReactNode }) {
  const user = useAuthStore((state) => state.user);
  const setSession = useAuthStore((state) => state.setSession);

  const token = typeof window !== "undefined" ? getToken() : undefined;

  const { data } = useQuery({
    queryKey: queryKeys.me,
    queryFn: checkSession,
    enabled: Boolean(token) && !user,
    staleTime: Infinity,
  });

  useEffect(() => {
    if (data && !user && token) {
      setSession(data, token);
    }
  }, [data, user, token, setSession]);

  return <>{children}</>;
}
