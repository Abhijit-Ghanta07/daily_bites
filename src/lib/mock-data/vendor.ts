import type { VendorPreferences } from "@/types/vendor";

// The backend has no field for notification preferences — this stays as the
// default local, unpersisted state for PreferencesCard.
export const VENDOR_PREFERENCES: VendorPreferences = {
  orderNotifications: true,
  paymentReminders: true,
  deliveryAlerts: false,
  marketingUpdates: false,
};
