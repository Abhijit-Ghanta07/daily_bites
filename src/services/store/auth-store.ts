import { create } from "zustand";

import { clearToken, setToken } from "@/lib/auth/token";
import type { AuthUser } from "@/types/auth";

type AuthState = {
  user: AuthUser | null;
  isAuthenticated: boolean;
  setSession: (user: AuthUser, token: string) => void;
  updateUser: (user: AuthUser) => void;
  clearSession: () => void;
};

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  isAuthenticated: false,
  setSession: (user, token) => {
    setToken(token);
    set({ user, isAuthenticated: true });
  },
  // For updating the already-authenticated user's profile fields (e.g. after
  // a PATCH /auth/me) without touching the session token.
  updateUser: (user) => {
    set({ user });
  },
  clearSession: () => {
    clearToken();
    set({ user: null, isAuthenticated: false });
  },
}));
