"use client";

import { useEffect, useRef, useState } from "react";

import { useAuthStore } from "@/services/store/auth-store";
import { ApiError } from "@/services/interceptor";
import type { AuthUser } from "@/types/auth";
import type { VendorProfile } from "@/types/vendor";
import { useUpdateProfileMutation } from "../_query/profile-query";

function toVendorProfile(user: AuthUser | null): VendorProfile {
  return {
    name: user?.name ?? "",
    ownerName: user?.ownerName ?? "",
    address: user?.address ?? "",
    phone: user?.phone ?? "",
    // No backend equivalent for this toggle — infer it from whether the
    // stored numbers already match, default to false otherwise.
    whatsappSameAsPhone: user ? user.whatsappNumber === user.phone : false,
    whatsappNumber: user?.whatsappNumber ?? "",
  };
}

export function useVendorProfileForm() {
  const user = useAuthStore((state) => state.user);
  const updateProfileMutation = useUpdateProfileMutation();

  const initial = toVendorProfile(user);
  const [name, setName] = useState(initial.name);
  const [ownerName, setOwnerName] = useState(initial.ownerName);
  const [address, setAddress] = useState(initial.address);
  const [phone, setPhone] = useState(initial.phone);
  const [whatsappSameAsPhone, setWhatsappSameAsPhone] = useState(
    initial.whatsappSameAsPhone
  );
  const [whatsappNumber, setWhatsappNumber] = useState(initial.whatsappNumber);

  // `user` is populated asynchronously (AuthProvider calls getMe() on
  // mount), so seed the form fields once it becomes available. Only do this
  // the first time the user shows up, so it doesn't clobber in-progress edits.
  const hasHydrated = useRef(false);
  useEffect(() => {
    if (hasHydrated.current || !user) return;
    hasHydrated.current = true;
    const profile = toVendorProfile(user);
    setName(profile.name);
    setOwnerName(profile.ownerName);
    setAddress(profile.address);
    setPhone(profile.phone);
    setWhatsappSameAsPhone(profile.whatsappSameAsPhone);
    setWhatsappNumber(profile.whatsappNumber);
  }, [user]);

  async function save() {
    try {
      await updateProfileMutation.mutateAsync({
        name,
        ownerName,
        address,
        phone,
        whatsappSameAsPhone,
        whatsappNumber: whatsappSameAsPhone ? phone : whatsappNumber,
      });
    } catch {
      // error state is surfaced via updateProfileMutation.error below
    }
  }

  const error = updateProfileMutation.error
    ? updateProfileMutation.error instanceof ApiError
      ? updateProfileMutation.error.message
      : "Unable to save profile. Please try again."
    : null;

  return {
    name,
    setName,
    ownerName,
    setOwnerName,
    address,
    setAddress,
    phone,
    setPhone,
    whatsappSameAsPhone,
    setWhatsappSameAsPhone,
    whatsappNumber,
    setWhatsappNumber,
    email: user?.email ?? null,
    plan: user?.plan ?? "FREE",
    isSubmitting: updateProfileMutation.isPending,
    isSaved: updateProfileMutation.isSuccess,
    error,
    save,
  };
}
