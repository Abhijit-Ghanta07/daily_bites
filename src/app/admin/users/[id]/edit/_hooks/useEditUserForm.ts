"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";

import { ROUTES } from "@/lib/routes";
import { ApiError } from "@/services/interceptor";
import type { Role } from "@/types/auth";
import type { AdminUser } from "../../../_query/users-api";
import {
  useDeleteUserMutation,
  useUpdateUserMutation,
  useVendorsQuery,
} from "../_query/edit-user-query";

export function useEditUserForm(user: AdminUser) {
  const router = useRouter();
  const { data: vendors } = useVendorsQuery();
  const updateUserMutation = useUpdateUserMutation();
  const deleteUserMutation = useDeleteUserMutation();

  const [name, setName] = useState(user.name);
  const [email, setEmail] = useState(user.email ?? "");
  const [phone, setPhone] = useState(user.phone ?? "");
  const [whatsappNumber, setWhatsappNumber] = useState(user.whatsappNumber ?? "");
  const [address, setAddress] = useState(user.address ?? "");
  const [role, setRole] = useState<Role>(user.role);
  const [vendorId, setVendorId] = useState<number | "">(user.vendorId ?? "");
  const [isActive, setIsActive] = useState(user.isActive);
  const [newPassword, setNewPassword] = useState("");

  // Re-seed the fields if a fresh copy of this user arrives before any edits
  // (e.g. cache refresh right after mount) — once only, guarded by ref.
  const hydratedForId = useRef(user.id);
  useEffect(() => {
    if (hydratedForId.current === user.id) return;
    hydratedForId.current = user.id;
    setName(user.name);
    setEmail(user.email ?? "");
    setPhone(user.phone ?? "");
    setWhatsappNumber(user.whatsappNumber ?? "");
    setAddress(user.address ?? "");
    setRole(user.role);
    setVendorId(user.vendorId ?? "");
    setIsActive(user.isActive);
  }, [user]);

  const canSubmit =
    Boolean(name.trim()) &&
    Boolean(email.trim() || phone.trim()) &&
    (role !== "STAFF" || vendorId !== "") &&
    !updateUserMutation.isPending;

  async function saveChanges() {
    if (!canSubmit) return;

    try {
      await updateUserMutation.mutateAsync({
        id: user.id,
        input: {
          name: name.trim(),
          email: email.trim() || undefined,
          phone: phone.trim() || undefined,
          whatsappNumber: whatsappNumber.trim() || undefined,
          address: address.trim() || undefined,
          role,
          isActive,
          password: newPassword.trim() || undefined,
          // Staff carry their vendor assignment; any other role gets unassigned.
          vendorId: role === "STAFF" ? (vendorId === "" ? null : vendorId) : null,
        },
      });
      router.push(ROUTES.ADMIN.USERS);
    } catch {
      // error state is surfaced via updateUserMutation.error below
    }
  }

  async function deleteAccount() {
    if (typeof window !== "undefined") {
      const confirmed = window.confirm(`Delete "${user.name}"? This cannot be undone.`);
      if (!confirmed) return;
    }

    try {
      await deleteUserMutation.mutateAsync(user.id);
      router.push(ROUTES.ADMIN.USERS);
    } catch {
      // error state is surfaced via deleteUserMutation.error below
    }
  }

  const mutationError = updateUserMutation.error ?? deleteUserMutation.error;
  const error = mutationError
    ? mutationError instanceof ApiError
      ? mutationError.message
      : "Unable to save changes. Please try again."
    : null;

  return {
    name,
    setName,
    email,
    setEmail,
    phone,
    setPhone,
    whatsappNumber,
    setWhatsappNumber,
    address,
    setAddress,
    role,
    setRole,
    vendorId,
    setVendorId,
    isActive,
    setIsActive,
    newPassword,
    setNewPassword,
    vendors: vendors ?? [],
    canSubmit,
    isSubmitting: updateUserMutation.isPending,
    isDeleting: deleteUserMutation.isPending,
    error,
    saveChanges,
    deleteAccount,
  };
}
