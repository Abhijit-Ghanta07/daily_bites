import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { formatMealType } from "@/types/delivery";
import type { MealType } from "@/types/delivery";
import type { InvoiceDetail } from "@/types/invoice";

function formatCurrency(amount: number) {
  return `₹${amount.toLocaleString("en-IN")}`;
}

function formatDate(value: string) {
  return new Date(value).toLocaleDateString("en-IN", { day: "numeric", month: "short" });
}

type LineItemRow = {
  key: string;
  date: string | null;
  label: string;
  price: number;
};

// MONTHLY subscriptions never had delivery logs stamped to them (see
// buildSubscriptionItems on the backend), so an empty deliveryLogs list
// plus a mealType-less SUBSCRIPTION item means "flat monthly rate", not
// "nothing delivered this period".
function buildLineItems(invoice: InvoiceDetail): LineItemRow[] {
  const rows: LineItemRow[] = [];

  const monthlyItem =
    invoice.deliveryLogs.length === 0
      ? invoice.items.find((item) => item.type === "SUBSCRIPTION" && item.mealType === null)
      : undefined;

  if (monthlyItem) {
    rows.push({
      key: "subscription-monthly",
      date: null,
      label: "Monthly Subscription",
      price: monthlyItem.amount,
    });
  } else {
    // Per-meal: the aggregated SUBSCRIPTION items only give a unit price per
    // meal type, so each delivered meal is priced by looking that up rather
    // than duplicating a per-log price the backend never stored.
    const unitPriceByMealType = new Map<string, number>();
    for (const item of invoice.items) {
      if (item.type === "SUBSCRIPTION" && item.mealType) {
        unitPriceByMealType.set(item.mealType, item.unitPrice ?? 0);
      }
    }
    for (const log of [...invoice.deliveryLogs].sort((a, b) => (a.date < b.date ? -1 : 1))) {
      rows.push({
        key: `delivery-${log.id}`,
        date: log.date,
        label: formatMealType(log.mealType as MealType),
        price: unitPriceByMealType.get(log.mealType) ?? 0,
      });
    }
  }

  for (const meal of [...invoice.extraMeals].sort((a, b) => (a.date < b.date ? -1 : 1))) {
    rows.push({
      key: `extra-${meal.id}`,
      date: meal.date,
      label: `Extra ${formatMealType(meal.mealType as MealType)}`,
      price: meal.price,
    });
  }

  return rows;
}

type InvoiceLineItemsCardProps = {
  invoice: InvoiceDetail;
};

export function InvoiceLineItemsCard({ invoice }: InvoiceLineItemsCardProps) {
  const rows = buildLineItems(invoice);

  return (
    <Card>
      <CardHeader>
        <CardTitle>Items</CardTitle>
      </CardHeader>
      <CardContent className="flex flex-col gap-1">
        <div className="label-sm grid grid-cols-[1fr_2fr_auto] gap-2 border-b border-border pb-2 text-on-surface-variant">
          <span>Date</span>
          <span>Item</span>
          <span className="text-right">Price</span>
        </div>

        {rows.length === 0 ? (
          <p className="body-sm py-3 text-on-surface-variant">No line items on this invoice.</p>
        ) : (
          rows.map((row) => (
            <div
              key={row.key}
              className="grid grid-cols-[1fr_2fr_auto] items-center gap-2 border-b border-border py-2 last:border-b-0"
            >
              <span className="body-sm text-on-surface-variant">
                {row.date ? formatDate(row.date) : "—"}
              </span>
              <span className="body-sm text-on-surface">{row.label}</span>
              <span className="body-sm text-right text-on-surface">
                {formatCurrency(row.price)}
              </span>
            </div>
          ))
        )}

        <div className="mt-2 flex items-center justify-between border-t border-border pt-3">
          <span className="label-md text-on-surface">Total</span>
          <span className="headline-sm text-on-surface">{formatCurrency(invoice.totalAmount)}</span>
        </div>
      </CardContent>
    </Card>
  );
}
