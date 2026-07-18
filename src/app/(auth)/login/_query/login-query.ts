"use client";

import { useMutation } from "@tanstack/react-query";

import { useAuthStore } from "@/services/store/auth-store";
import { loginRequest } from "./login-api";

export function useLoginMutation() {
  const setSession = useAuthStore((state) => state.setSession);

  return useMutation({
    mutationFn: loginRequest,
    onSuccess: ({ user, token }) => {
      setSession(user, token);
    },
  });
}
