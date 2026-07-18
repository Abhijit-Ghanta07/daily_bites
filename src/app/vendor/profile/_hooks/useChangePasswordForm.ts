"use client";

import { useState } from "react";
import { useForm, type Resolver } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { ApiError } from "@/services/interceptor";
import { useChangePasswordMutation } from "../_query/profile-query";
import { changePasswordSchema } from "../_schema/changePasswordSchema";
import type { ChangePasswordValues } from "../_types/changePasswordTypes";

export function useChangePasswordForm() {
  const changePasswordMutation = useChangePasswordMutation();
  // Tracked manually rather than via RHF's isSubmitSuccessful: the
  // form.reset() below resets isSubmitSuccessful back to false in the same
  // tick, so the built-in flag would never actually show the success message.
  const [isSuccess, setIsSuccess] = useState(false);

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
    setIsSuccess(false);
    try {
      await changePasswordMutation.mutateAsync(values);
      form.reset();
      setIsSuccess(true);
    } catch {
      // error state is surfaced via changePasswordMutation.error below
    }
  }

  const submitError = changePasswordMutation.error
    ? changePasswordMutation.error instanceof ApiError
      ? changePasswordMutation.error.message
      : "Unable to update password. Please try again."
    : null;

  return {
    ...form,
    onSubmit: form.handleSubmit(submitPasswordChange),
    isSuccess,
    submitError,
  };
}
