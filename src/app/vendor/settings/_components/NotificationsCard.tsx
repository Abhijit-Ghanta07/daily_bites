"use client";

import {
  Accordion,
  AccordionItem,
  AccordionPanel,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Card, CardContent } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import type { VendorPreferences } from "@/types/vendor";
import { useVendorNotificationsForm } from "../_hooks/useVendorNotificationsForm";

const PREFERENCE_ITEMS: { key: keyof VendorPreferences; label: string }[] = [
  { key: "notifyNewOrder", label: "New Order Notifications" },
  { key: "notifyPaymentReminders", label: "Payment Reminders" },
  { key: "notifyDeliveryAlerts", label: "Delivery Alerts" },
  { key: "notifyMarketingUpdates", label: "Marketing Updates" },
];

export function NotificationsCard() {
  const { preferences, toggle } = useVendorNotificationsForm();

  return (
    <Card>
      <CardContent>
        <Accordion>
          <AccordionItem value="notifications">
            <AccordionTrigger className="label-md text-on-surface">
              Notifications
            </AccordionTrigger>
            <AccordionPanel>
              <div className="flex flex-col gap-4">
                {PREFERENCE_ITEMS.map((item) => (
                  <div key={item.key} className="flex items-center justify-between gap-3">
                    <Label htmlFor={item.key} className="body-md font-normal text-on-surface">
                      {item.label}
                    </Label>
                    <Switch
                      id={item.key}
                      checked={preferences[item.key]}
                      onCheckedChange={() => toggle(item.key)}
                    />
                  </div>
                ))}
              </div>
            </AccordionPanel>
          </AccordionItem>
        </Accordion>
      </CardContent>
    </Card>
  );
}
