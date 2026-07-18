"use client";

import { useState } from "react";

import { VENDOR_PREFERENCES } from "@/lib/mock-data/vendor";
import type { VendorPreferences } from "@/types/vendor";
import { useUpdatePreferencesMutation } from "../_query/profile-query";

export function useVendorPreferencesForm() {
  const updatePreferencesMutation = useUpdatePreferencesMutation();
  const [preferences, setPreferences] = useState<VendorPreferences>(
    VENDOR_PREFERENCES
  );

  function toggle(key: keyof VendorPreferences) {
    setPreferences((prev) => {
      const next = { ...prev, [key]: !prev[key] };
      updatePreferencesMutation.mutate(next);
      return next;
    });
  }

  return { preferences, toggle };
}
