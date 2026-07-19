import { formatMealType } from "@/types/delivery";
import type { MealType } from "@/types/delivery";
import type { InvoiceDetail, InvoiceItem, InvoiceItemType } from "@/types/invoice";

export type InvoiceLineItemRow = {
  key: string;
  date: string | null;
  label: string;
  price: number;
  type: InvoiceItemType;
  mealType: MealType | null;
  quantity: number;
  unitPrice: number;
  notes: string | null;
};

function labelForItem(item: InvoiceItem): string {
  if (!item.mealType) {
    // The only date-less item today is the flat MONTHLY subscription
    // charge — anything else falls back to whatever description it was
    // saved with.
    return item.type === "SUBSCRIPTION" ? "Monthly Subscription" : item.description;
  }

  const mealLabel = formatMealType(item.mealType as MealType);
  const base = item.type === "EXTRA_MEAL" ? `Extra ${mealLabel}` : mealLabel;
  const quantity = item.quantity ?? 1;
  return quantity > 1 ? `${base} ×${quantity}` : base;
}

// Shared by the on-screen line-items card and the generated PDF, so the two
// can never drift apart. Reads directly off each saved InvoiceItem (its own
// date/mealType/quantity/notes) rather than cross-referencing the
// deliveryLogs/extraMeals relations — that cross-reference used to miss any
// ad-hoc item added via the edit page (one with no backing DB record), and
// couldn't survive an edit that changes a row's date/price/quantity anyway.
export function buildInvoiceLineItems(invoice: InvoiceDetail): InvoiceLineItemRow[] {
  return [...invoice.items]
    .sort((a, b) => {
      if (a.date === b.date) return 0;
      if (a.date === null) return -1;
      if (b.date === null) return 1;
      return a.date < b.date ? -1 : 1;
    })
    .map((item) => ({
      key: `item-${item.id}`,
      date: item.date,
      label: labelForItem(item),
      price: item.amount,
      type: item.type,
      mealType: item.mealType as MealType | null,
      quantity: item.quantity ?? 1,
      unitPrice: item.unitPrice ?? item.amount,
      notes: item.notes,
    }));
}
