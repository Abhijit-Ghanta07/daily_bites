import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { Customer } from "@/types/customer";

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
      </CardContent>
    </Card>
  );
}
