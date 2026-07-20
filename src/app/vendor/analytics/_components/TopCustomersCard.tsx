import Link from "next/link";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ROUTES } from "@/lib/routes";

function formatCurrency(amount: number) {
  return `₹${amount.toLocaleString("en-IN")}`;
}

type TopCustomersCardProps = {
  customers: { customerId: number; customerName: string; total: number }[];
};

// A ranked top-N list, not a bar chart — past a handful of named categories
// a table/list reads better than bars (see dataviz form guidance), and each
// row still gets a thin proportional bar for an at-a-glance sense of scale.
export function TopCustomersCard({ customers }: TopCustomersCardProps) {
  const max = Math.max(...customers.map((customer) => customer.total), 1);

  return (
    <Card>
      <CardHeader>
        <CardTitle>Top Customers by Spend</CardTitle>
      </CardHeader>
      <CardContent className="flex flex-col gap-3">
        {customers.length === 0 ? (
          <p className="body-sm text-on-surface-variant">No billed customers yet.</p>
        ) : (
          customers.map((customer, index) => (
            <Link
              key={customer.customerId}
              href={ROUTES.VENDOR.CUSTOMER_DETAILS(String(customer.customerId))}
              className="flex items-center gap-3 rounded-lg p-1 transition-colors hover:bg-muted"
            >
              <span className="label-sm flex size-6 shrink-0 items-center justify-center rounded-full bg-muted text-on-surface-variant">
                {index + 1}
              </span>
              <div className="min-w-0 flex-1">
                <p className="body-sm truncate text-on-surface">{customer.customerName}</p>
                <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-muted">
                  <div
                    className="h-full rounded-full bg-chart-1"
                    style={{ width: `${Math.max((customer.total / max) * 100, 3)}%` }}
                  />
                </div>
              </div>
              <span className="label-md shrink-0 text-on-surface">{formatCurrency(customer.total)}</span>
            </Link>
          ))
        )}
      </CardContent>
    </Card>
  );
}
