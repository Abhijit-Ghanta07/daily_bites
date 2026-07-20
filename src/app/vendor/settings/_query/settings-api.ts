import { authApi, unwrap } from "@/services/interceptor";
import type { AuthUser } from "@/types/auth";
import type { VendorAutomationSettings, VendorPreferences } from "@/types/vendor";

export type UpdateMeInput = {
  overdueGraceDays?: number;
  autoMarkDeliveredMinutes?: number | null;
  notifyNewOrder?: boolean;
  notifyPaymentReminders?: boolean;
  notifyDeliveryAlerts?: boolean;
  notifyMarketingUpdates?: boolean;
};

const updateMe = (input: UpdateMeInput) => unwrap<AuthUser>(authApi.patch("/auth/me", input));

export function updateVendorAutomationSettings(input: VendorAutomationSettings) {
  return updateMe({
    overdueGraceDays: input.overdueGraceDays,
    // A disabled timer is represented as null on the backend, not 0 — 0
    // would mean "mark delivered instantly," which isn't what "off" means.
    autoMarkDeliveredMinutes: input.autoMarkDeliveredEnabled ? input.autoMarkDeliveredMinutes : null,
  });
}

export function updateVendorNotifications(input: VendorPreferences) {
  return updateMe(input);
}
