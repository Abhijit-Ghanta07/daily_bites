import type { VendorPreferences, VendorProfile } from "@/types/vendor";

export const VENDOR_PROFILE: VendorProfile = {
  name: "Rohan Kulkarni",
  phone: "+91 98200 12345",
  whatsappSameAsPhone: true,
  whatsappNumber: "",
};

export const VENDOR_PREFERENCES: VendorPreferences = {
  orderNotifications: true,
  paymentReminders: true,
  deliveryAlerts: false,
  marketingUpdates: false,
};
