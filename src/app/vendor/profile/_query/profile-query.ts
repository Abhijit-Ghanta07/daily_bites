"use client";

import { useMutation } from "@tanstack/react-query";

import { useAuthStore } from "@/services/store/auth-store";
import { changePassword, updateVendorPreferences, updateVendorProfile } from "./profile-api";

export function useUpdateProfileMutation() {
  const updateUser = useAuthStore((state) => state.updateUser);

  return useMutation({
    mutationFn: updateVendorProfile,
    // Sync the fresh user into the auth store so the header/profile display
    // reflects the change without a refetch of /auth/me.
    onSuccess: (updatedUser) => {
      updateUser(updatedUser);
    },
  });
}

export function useChangePasswordMutation() {
  return useMutation({ mutationFn: changePassword });
}

// Local-only (see profile-api.ts) — kept as a mutation for consistency.
export function useUpdatePreferencesMutation() {
  return useMutation({ mutationFn: updateVendorPreferences });
}
