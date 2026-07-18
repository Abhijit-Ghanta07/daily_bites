"use client";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import type { VendorPreferences } from "@/types/vendor";
import { useVendorPreferencesForm } from "../_hooks/useVendorPreferencesForm";

const PREFERENCE_ITEMS: { key: keyof VendorPreferences; label: string }[] = [
  { key: "orderNotifications", label: "New Order Notifications" },
  { key: "paymentReminders", label: "Payment Reminders" },
  { key: "deliveryAlerts", label: "Delivery Alerts" },
  { key: "marketingUpdates", label: "Marketing Updates" },
];

export function PreferencesCard() {
  const { preferences, toggle } = useVendorPreferencesForm();

  return (
    <Card>
      <CardHeader>
        <CardTitle>Preferences</CardTitle>
      </CardHeader>
      <CardContent className="flex flex-col gap-4">
        {PREFERENCE_ITEMS.map((item) => (
          <div
            key={item.key}
            className="flex items-center justify-between gap-3"
          >
            <Label
              htmlFor={item.key}
              className="body-md font-normal text-on-surface"
            >
              {item.label}
            </Label>
            <Switch
              id={item.key}
              checked={preferences[item.key]}
              onCheckedChange={() => toggle(item.key)}
            />
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
