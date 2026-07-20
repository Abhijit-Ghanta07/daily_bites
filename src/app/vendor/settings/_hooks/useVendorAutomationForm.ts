"use client";

import { useEffect, useRef, useState } from "react";

import { useAuthStore } from "@/services/store/auth-store";
import { ApiError } from "@/services/interceptor";
import type { AuthUser } from "@/types/auth";
import type { VendorAutomationSettings } from "@/types/vendor";
import { useUpdateAutomationSettingsMutation } from "../_query/settings-query";

// A disabled timer has no minutes value on the backend (null) — the form
// still needs a positive number to show/edit once the vendor turns it on,
// so a reasonable default (1 hour) is used rather than leaving it blank.
const DEFAULT_AUTO_MARK_MINUTES = 60;

function toAutomationSettings(user: AuthUser | null): VendorAutomationSettings {
  return {
    overdueGraceDays: user?.overdueGraceDays ?? 0,
    autoMarkDeliveredEnabled: user?.autoMarkDeliveredMinutes != null,
    autoMarkDeliveredMinutes: user?.autoMarkDeliveredMinutes ?? DEFAULT_AUTO_MARK_MINUTES,
  };
}

export function useVendorAutomationForm() {
  const user = useAuthStore((state) => state.user);
  const updateSettingsMutation = useUpdateAutomationSettingsMutation();

  const initial = toAutomationSettings(user);
  const [overdueGraceDays, setOverdueGraceDays] = useState(initial.overdueGraceDays);
  const [autoMarkDeliveredEnabled, setAutoMarkDeliveredEnabled] = useState(
    initial.autoMarkDeliveredEnabled
  );
  const [autoMarkDeliveredMinutes, setAutoMarkDeliveredMinutes] = useState(
    initial.autoMarkDeliveredMinutes
  );

  const hasHydrated = useRef(false);
  useEffect(() => {
    if (hasHydrated.current || !user) return;
    hasHydrated.current = true;
    const settings = toAutomationSettings(user);
    setOverdueGraceDays(settings.overdueGraceDays);
    setAutoMarkDeliveredEnabled(settings.autoMarkDeliveredEnabled);
    setAutoMarkDeliveredMinutes(settings.autoMarkDeliveredMinutes);
  }, [user]);

  async function save() {
    try {
      await updateSettingsMutation.mutateAsync({
        overdueGraceDays,
        autoMarkDeliveredEnabled,
        autoMarkDeliveredMinutes,
      });
    } catch {
      // error state is surfaced via updateSettingsMutation.error below
    }
  }

  const error = updateSettingsMutation.error
    ? updateSettingsMutation.error instanceof ApiError
      ? updateSettingsMutation.error.message
      : "Unable to save settings. Please try again."
    : null;

  return {
    overdueGraceDays,
    setOverdueGraceDays,
    autoMarkDeliveredEnabled,
    setAutoMarkDeliveredEnabled,
    autoMarkDeliveredMinutes,
    setAutoMarkDeliveredMinutes,
    isSubmitting: updateSettingsMutation.isPending,
    isSaved: updateSettingsMutation.isSuccess,
    error,
    save,
  };
}
