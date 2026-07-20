"use client";

import { useEffect, useRef, useState } from "react";

import { useAuthStore } from "@/services/store/auth-store";
import type { AuthUser } from "@/types/auth";
import type { VendorPreferences } from "@/types/vendor";
import { useUpdateNotificationsMutation } from "../_query/settings-query";

function toPreferences(user: AuthUser | null): VendorPreferences {
  return {
    notifyNewOrder: user?.notifyNewOrder ?? true,
    notifyPaymentReminders: user?.notifyPaymentReminders ?? true,
    notifyDeliveryAlerts: user?.notifyDeliveryAlerts ?? true,
    notifyMarketingUpdates: user?.notifyMarketingUpdates ?? false,
  };
}

export function useVendorNotificationsForm() {
  const user = useAuthStore((state) => state.user);
  const updateNotificationsMutation = useUpdateNotificationsMutation();

  const [preferences, setPreferences] = useState<VendorPreferences>(toPreferences(user));

  const hasHydrated = useRef(false);
  useEffect(() => {
    if (hasHydrated.current || !user) return;
    hasHydrated.current = true;
    setPreferences(toPreferences(user));
  }, [user]);

  function toggle(key: keyof VendorPreferences) {
    setPreferences((prev) => {
      const next = { ...prev, [key]: !prev[key] };
      updateNotificationsMutation.mutate(next);
      return next;
    });
  }

  return { preferences, toggle, isPending: updateNotificationsMutation.isPending };
}
