"use client";

import { useForm, type Resolver } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { changePassword } from "../_query/changePassword";
import { changePasswordSchema } from "../_schema/changePasswordSchema";
import type { ChangePasswordValues } from "../_types/changePasswordTypes";

export function useChangePasswordForm() {
  const form = useForm<ChangePasswordValues>({
    // Double-cast needed: zod 4.4.x and @hookform/resolvers 5.4.0 have a
    // known internal type-version mismatch; runtime validation is unaffected.
    resolver: zodResolver(
      changePasswordSchema as unknown as Parameters<typeof zodResolver>[0]
    ) as unknown as Resolver<ChangePasswordValues>,
    defaultValues: {
      currentPassword: "",
      newPassword: "",
      confirmPassword: "",
    },
  });

  async function submitPasswordChange(values: ChangePasswordValues) {
    await changePassword(values);
    form.reset();
  }

  return {
    ...form,
    onSubmit: form.handleSubmit(submitPasswordChange),
  };
}
