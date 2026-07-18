"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useForm, type Resolver } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { getHomeRouteForRole } from "@/lib/auth/roles";
import { ApiError } from "@/services/interceptor";
import { loginSchema } from "../_schema/login-schema";
import { useLoginMutation } from "../_query/login-query";
import type { LoginFormValues } from "../_types/login-types";

export function useLoginForm() {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const loginMutation = useLoginMutation();

  const form = useForm<LoginFormValues>({
    // Double-cast needed: zod 4.4.x and @hookform/resolvers 5.4.0 have a
    // known internal type-version mismatch; runtime validation is unaffected.
    resolver: zodResolver(
      loginSchema as unknown as Parameters<typeof zodResolver>[0]
    ) as unknown as Resolver<LoginFormValues>,
    defaultValues: { email: "", password: "", keepSignedIn: true },
  });

  async function submitLogin(values: LoginFormValues) {
    try {
      const { user } = await loginMutation.mutateAsync(values);
      // Admins land on their console, vendors/staff on the dashboard.
      router.push(getHomeRouteForRole(user.role));
    } catch {
      // error state is surfaced via loginMutation.error below
    }
  }

  const loginError = loginMutation.error
    ? loginMutation.error instanceof ApiError
      ? loginMutation.error.message
      : "Unable to sign in. Please try again."
    : null;

  return {
    ...form,
    onSubmit: form.handleSubmit(submitLogin),
    showPassword,
    toggleShowPassword: () => setShowPassword((prev) => !prev),
    loginError,
  };
}
