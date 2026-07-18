"use client";

import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";

import { ROUTES } from "@/lib/routes";
import { ApiError } from "@/services/interceptor";
import type { Role } from "@/types/auth";
import { useCreateUserMutation, useVendorsQuery } from "../_query/create-user-query";

export function useAddUserForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { data: vendors } = useVendorsQuery();
  const createUserMutation = useCreateUserMutation();

  // Arriving from a vendor's "Add Staff" shortcut (?vendorId=) preselects the
  // Staff role with that vendor already assigned.
  const prefillVendorId = Number(searchParams.get("vendorId"));
  const hasVendorPrefill = Number.isFinite(prefillVendorId) && prefillVendorId > 0;

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState<Role>(hasVendorPrefill ? "STAFF" : "VENDOR");
  const [vendorId, setVendorId] = useState<number | "">(
    hasVendorPrefill ? prefillVendorId : ""
  );

  const canSubmit =
    Boolean(name.trim()) &&
    Boolean(password.trim()) &&
    Boolean(email.trim() || phone.trim()) &&
    (role !== "STAFF" || vendorId !== "") &&
    !createUserMutation.isPending;

  async function submit() {
    if (!canSubmit) return;

    try {
      await createUserMutation.mutateAsync({
        name: name.trim(),
        email: email.trim() || undefined,
        phone: phone.trim() || undefined,
        password,
        role,
        vendorId: role === "STAFF" && vendorId !== "" ? vendorId : undefined,
      });
      router.push(ROUTES.ADMIN.USERS);
    } catch {
      // error state is surfaced via createUserMutation.error below
    }
  }

  const error = createUserMutation.error
    ? createUserMutation.error instanceof ApiError
      ? createUserMutation.error.message
      : "Unable to create the account. Please try again."
    : null;

  return {
    name,
    setName,
    email,
    setEmail,
    phone,
    setPhone,
    password,
    setPassword,
    role,
    setRole,
    vendorId,
    setVendorId,
    vendors: vendors ?? [],
    canSubmit,
    isSubmitting: createUserMutation.isPending,
    error,
    submit,
  };
}
