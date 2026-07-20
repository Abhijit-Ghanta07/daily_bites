"use client";

import { useMutation } from "@tanstack/react-query";

import { useAuthStore } from "@/services/store/auth-store";
import { updateVendorAutomationSettings, updateVendorNotifications } from "./settings-api";

export function useUpdateAutomationSettingsMutation() {
  const updateUser = useAuthStore((state) => state.updateUser);

  return useMutation({
    mutationFn: updateVendorAutomationSettings,
    onSuccess: (updatedUser) => {
      updateUser(updatedUser);
    },
  });
}

export function useUpdateNotificationsMutation() {
  const updateUser = useAuthStore((state) => state.updateUser);

  return useMutation({
    mutationFn: updateVendorNotifications,
    onSuccess: (updatedUser) => {
      updateUser(updatedUser);
    },
  });
}
