import { Mail, MapPin, MessageCircle, NotebookText, Phone } from "lucide-react";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  DIET_PREFERENCE_LABELS,
  DIET_PREFERENCE_STYLES,
} from "@/lib/customer-display";
import { cn } from "@/lib/utils";
import type { Customer } from "@/types/customer";

function formatCurrency(amount: number) {
  return `₹${amount.toLocaleString("en-IN")}`;
}

type CustomerContactCardProps = {
  customer: Customer;
};

export function CustomerContactCard({ customer }: CustomerContactCardProps) {
  const rows = [
    { icon: Phone, label: "Phone", value: customer.phone },
    { icon: MessageCircle, label: "WhatsApp", value: customer.whatsappNumber },
    { icon: Mail, label: "Email", value: customer.email },
    { icon: MapPin, label: "Address", value: customer.address },
  ].filter((row) => Boolean(row.value));

  return (
    <Card>
      <CardHeader>
        <CardTitle>Contact</CardTitle>
      </CardHeader>
      <CardContent className="flex flex-col gap-3">
        <div className="flex items-center justify-between gap-3">
          <span
            className={cn(
              "label-sm rounded-full px-2.5 py-1",
              DIET_PREFERENCE_STYLES[customer.dietPreference]
            )}
          >
            {DIET_PREFERENCE_LABELS[customer.dietPreference]}
          </span>
          {customer.advanceAmount != null && customer.advanceAmount > 0 && (
            <span className="body-sm text-on-surface-variant">
              Advance paid: <span className="text-on-surface">{formatCurrency(customer.advanceAmount)}</span>
            </span>
          )}
        </div>

        {rows.length === 0 ? (
          <p className="body-sm text-on-surface-variant">No contact info on file.</p>
        ) : (
          rows.map(({ icon: Icon, label, value }) => (
            <div key={label} className="flex items-start gap-3">
              <Icon className="mt-0.5 size-4 shrink-0 text-muted-foreground" />
              <div className="min-w-0">
                <p className="label-sm text-on-surface-variant">{label}</p>
                <p className="body-sm text-on-surface">{value}</p>
              </div>
            </div>
          ))
        )}

        {customer.note && (
          <div className="flex items-start gap-3 border-t border-border pt-3">
            <NotebookText className="mt-0.5 size-4 shrink-0 text-muted-foreground" />
            <div className="min-w-0">
              <p className="label-sm text-on-surface-variant">Note</p>
              <p className="body-sm whitespace-pre-line text-on-surface">{customer.note}</p>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
