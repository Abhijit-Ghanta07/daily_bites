export type VendorProfile = {
  name: string;
  phone: string;
  whatsappSameAsPhone: boolean;
  whatsappNumber: string;
};

export type VendorPreferences = {
  orderNotifications: boolean;
  paymentReminders: boolean;
  deliveryAlerts: boolean;
  marketingUpdates: boolean;
};
