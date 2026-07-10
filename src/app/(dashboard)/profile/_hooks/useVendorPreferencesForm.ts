"use client";

import { useState } from "react";

import { VENDOR_PREFERENCES } from "@/lib/mock-data/vendor";
import type { VendorPreferences } from "@/types/vendor";
import { updateVendorPreferences } from "../_query/updateVendorPreferences";

export function useVendorPreferencesForm() {
  const [preferences, setPreferences] = useState<VendorPreferences>(
    VENDOR_PREFERENCES
  );

  function toggle(key: keyof VendorPreferences) {
    setPreferences((prev) => {
      const next = { ...prev, [key]: !prev[key] };
      void updateVendorPreferences(next);
      return next;
    });
  }

  return { preferences, toggle };
}
