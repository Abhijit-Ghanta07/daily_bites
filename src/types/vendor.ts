export type VendorProfile = {
  name: string;
  ownerName: string;
  address: string;
  phone: string;
  whatsappSameAsPhone: boolean;
  whatsappNumber: string;
};

export type VendorPreferences = {
  notifyNewOrder: boolean;
  notifyPaymentReminders: boolean;
  notifyDeliveryAlerts: boolean;
  notifyMarketingUpdates: boolean;
};

export type VendorAutomationSettings = {
  overdueGraceDays: number;
  autoMarkDeliveredEnabled: boolean;
  autoMarkDeliveredMinutes: number;
};
