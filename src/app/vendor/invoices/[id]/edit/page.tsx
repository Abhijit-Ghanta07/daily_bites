"use client";

import { useState } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { ArrowLeft, Plus, Trash2 } from "lucide-react";

import { DatePicker } from "@/components/common/DatePicker";
import { MealTypeSelect } from "@/components/common/MealTypeSelect";
import { Badge } from "@/components/ui/badge";
import { Button, buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Skeleton } from "@/components/ui/skeleton";
import { buildInvoiceLineItems, type InvoiceLineItemRow } from "@/lib/invoice-line-items";
import { ROUTES } from "@/lib/routes";
import { ApiError } from "@/services/interceptor";
import type { MealType } from "@/types/delivery";
import type { InvoiceDetail, InvoiceItemType } from "@/types/invoice";
import { useInvoiceDetailQuery } from "../_query/invoice-details-query";
import { useUpdateInvoiceMutation } from "./_query/edit-invoice-query";

function formatCurrency(amount: number) {
  return `₹${amount.toLocaleString("en-IN")}`;
}

function getTodayDate() {
  return new Date().toISOString().slice(0, 10);
}

// A row with a meal type is fully structured (date + meal type + price +
// qty + notes, editable via pickers) — this covers every dated meal,
// subscription-delivered or extra. A row without one (the flat "Monthly
// Subscription" charge) has no natural date/meal type to pick, so it stays
// a plain label.
type ItemRow = {
  key: string;
  type: InvoiceItemType;
  mealType: MealType | null;
  date: string | null;
  label: string;
  unitPrice: string;
  quantity: string;
  notes: string;
};

let rowKeySeq = 0;
function nextKey() {
  rowKeySeq += 1;
  return `item-${rowKeySeq}`;
}

function toEditableRow(row: InvoiceLineItemRow): ItemRow {
  return {
    key: nextKey(),
    type: row.type,
    mealType: row.mealType,
    // The backend serializes dates as full ISO timestamps even for
    // date-only columns — DatePicker only understands "YYYY-MM-DD", so this
    // must be sliced or the field renders as unset.
    date: row.date ? row.date.slice(0, 10) : null,
    label: row.label,
    unitPrice: String(row.unitPrice),
    quantity: String(row.quantity),
    notes: row.notes ?? "",
  };
}

// Matches the backend's own "{MEAL_TYPE} on {date}" / "Extra {MEAL_TYPE} on
// {date}" conventions, so a manually added or re-dated item reads the same
// as one the backend generated itself.
function describeRow(row: Pick<ItemRow, "type" | "mealType" | "date" | "label">): string {
  if (!row.mealType || !row.date) return row.label;
  return row.type === "EXTRA_MEAL" ? `Extra ${row.mealType} on ${row.date}` : `${row.mealType} on ${row.date}`;
}

export default function EditInvoicePage() {
  const params = useParams<{ id: string }>();
  const invoiceId = Number(params.id);

  const { data: invoice, isLoading, error } = useInvoiceDetailQuery(invoiceId);

  if (isLoading) {
    return (
      <div className="flex flex-col gap-5 p-4">
        <div className="flex items-center gap-3">
          <Skeleton className="size-8 rounded-md" />
          <Skeleton className="h-6 w-32" />
        </div>
        <Skeleton className="h-40 w-full rounded-lg" />
        <Skeleton className="h-56 w-full rounded-lg" />
      </div>
    );
  }

  if (error instanceof ApiError && error.statusCode === 404) {
    return (
      <div className="flex flex-col gap-5 p-4">
        <p className="body-sm text-on-surface-variant">
          Invoice not found.{" "}
          <Link href={ROUTES.VENDOR.INVOICES} className="text-primary underline">
            Back to invoices
          </Link>
        </p>
      </div>
    );
  }

  if (error || !invoice) {
    return (
      <div className="flex flex-col gap-5 p-4">
        <p className="body-sm text-destructive">
          Failed to load invoice{error ? `: ${error.message}` : "."}
        </p>
      </div>
    );
  }

  if (invoice.status === "PAID") {
    return (
      <div className="flex flex-col gap-5 p-4">
        <div className="flex items-center gap-3">
          <Link
            href={ROUTES.VENDOR.INVOICE_DETAILS(String(invoiceId))}
            aria-label="Back to invoice"
            className={buttonVariants({ variant: "ghost", size: "icon" })}
          >
            <ArrowLeft className="size-4" />
          </Link>
          <h1 className="headline-lg-mobile text-on-surface">Edit Invoice</h1>
        </div>
        <p className="body-sm rounded-lg border border-border bg-card p-4 text-on-surface-variant">
          {invoice.invoiceNumber} is already paid and can no longer be edited.
        </p>
      </div>
    );
  }

  // Mounted only once `invoice` is guaranteed loaded, so its form state can
  // be lazily initialized straight from props — no effect-driven "seed on
  // load" step needed.
  return <EditInvoiceForm invoice={invoice} invoiceId={invoiceId} />;
}

type EditInvoiceFormProps = {
  invoice: InvoiceDetail;
  invoiceId: number;
};

function EditInvoiceForm({ invoice, invoiceId }: EditInvoiceFormProps) {
  const router = useRouter();
  const updateInvoiceMutation = useUpdateInvoiceMutation(invoiceId);

  const [periodStart, setPeriodStart] = useState(() => invoice.periodStart.slice(0, 10));
  const [periodEnd, setPeriodEnd] = useState(() => invoice.periodEnd.slice(0, 10));
  const [rows, setRows] = useState<ItemRow[]>(() => buildInvoiceLineItems(invoice).map(toEditableRow));

  const [newItemDate, setNewItemDate] = useState(getTodayDate);
  const [newItemMealType, setNewItemMealType] = useState<MealType>("BREAKFAST");
  const [newItemPrice, setNewItemPrice] = useState("");
  const [newItemQuantity, setNewItemQuantity] = useState("1");

  function updateRow(
    key: string,
    patch: Partial<Pick<ItemRow, "date" | "mealType" | "unitPrice" | "quantity">>
  ) {
    setRows((current) => current.map((row) => (row.key === key ? { ...row, ...patch } : row)));
  }

  function removeRow(key: string) {
    setRows((current) => current.filter((row) => row.key !== key));
  }

  // Every subscription-delivered meal already appears as its own row (the
  // backend now generates one per delivery log, whatever its status) — this
  // is for a genuinely missing entry: a delivery with no log at all, backed
  // in right here with a date/meal type/price instead of a separate form.
  function addBlankRow() {
    setRows((current) => [
      ...current,
      {
        key: nextKey(),
        type: "SUBSCRIPTION",
        mealType: newItemMealType,
        date: getTodayDate(),
        label: "",
        unitPrice: "0",
        quantity: "1",
        notes: "",
      },
    ]);
  }

  function addExtraMealItem() {
    const price = Number(newItemPrice);
    const quantity = Number(newItemQuantity) || 1;
    if (!newItemDate || !Number.isFinite(price) || price <= 0 || quantity <= 0) return;

    setRows((current) => [
      ...current,
      {
        key: nextKey(),
        type: "EXTRA_MEAL",
        mealType: newItemMealType,
        date: newItemDate,
        label: "",
        unitPrice: String(price),
        quantity: String(quantity),
        notes: "",
      },
    ]);
    setNewItemPrice("");
    setNewItemQuantity("1");
  }

  const parsedRows = rows
    .map((row) => {
      const unitPrice = Number(row.unitPrice);
      const quantity = Number(row.quantity) || 1;
      return { ...row, unitPrice, quantity, total: unitPrice * quantity };
    })
    .filter((row) => Number.isFinite(row.unitPrice) && row.unitPrice >= 0 && row.quantity > 0);

  const total = parsedRows.reduce((sum, row) => sum + row.total, 0);

  async function handleSubmit() {
    if (parsedRows.length === 0 || !periodStart || !periodEnd) return;

    try {
      await updateInvoiceMutation.mutateAsync({
        periodStart,
        periodEnd,
        items: parsedRows.map((row) => ({
          type: row.type,
          description: describeRow(row),
          mealType: row.mealType ?? undefined,
          date: row.date ?? undefined,
          quantity: row.quantity,
          unitPrice: row.unitPrice,
          amount: row.total,
          notes: row.notes.trim() || undefined,
        })),
      });
      router.push(ROUTES.VENDOR.INVOICE_DETAILS(String(invoiceId)));
    } catch {
      // error state is surfaced via updateInvoiceMutation.error below
    }
  }

  const submitError = updateInvoiceMutation.error
    ? updateInvoiceMutation.error instanceof ApiError
      ? updateInvoiceMutation.error.message
      : "Something went wrong. Please try again."
    : null;

  const canSubmit =
    parsedRows.length > 0 && !!periodStart && !!periodEnd && !updateInvoiceMutation.isPending;

  return (
    <div className="flex flex-col gap-5 p-4">
      <div className="flex items-center gap-3">
        <Link
          href={ROUTES.VENDOR.INVOICE_DETAILS(String(invoiceId))}
          aria-label="Back to invoice"
          className={buttonVariants({ variant: "ghost", size: "icon" })}
        >
          <ArrowLeft className="size-4" />
        </Link>
        <h1 className="headline-lg-mobile truncate text-on-surface">
          Edit {invoice.invoiceNumber}
        </h1>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Billing Period</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col gap-4">
          <p className="body-sm text-on-surface-variant">Billed to {invoice.customer.name}</p>
          <div className="grid grid-cols-2 gap-3">
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="edit-invoice-period-start">Period Start</Label>
              <DatePicker id="edit-invoice-period-start" value={periodStart} onChange={setPeriodStart} />
            </div>
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="edit-invoice-period-end">Period End</Label>
              <DatePicker id="edit-invoice-period-end" value={periodEnd} onChange={setPeriodEnd} />
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Line Items</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col gap-3">
          {rows.map((row) => (
            <div key={row.key} className="flex flex-col gap-2 rounded-lg border border-border p-3">
              <div className="flex flex-col gap-2 sm:flex-row sm:items-end">
                {row.mealType ? (
                  <>
                    <div className="flex flex-1 flex-col gap-1.5">
                      <Label htmlFor={`edit-item-date-${row.key}`}>
                        Date
                        {row.type === "EXTRA_MEAL" && (
                          <Badge variant="warning" className="ml-1.5">
                            Extra
                          </Badge>
                        )}
                      </Label>
                      <DatePicker
                        id={`edit-item-date-${row.key}`}
                        value={row.date ?? ""}
                        onChange={(value) => updateRow(row.key, { date: value })}
                      />
                    </div>
                    <div className="flex flex-1 flex-col gap-1.5">
                      <Label>Meal Type</Label>
                      <MealTypeSelect
                        value={row.mealType}
                        onChange={(value) => updateRow(row.key, { mealType: value })}
                      />
                    </div>
                  </>
                ) : (
                  <div className="flex flex-1 flex-col gap-1.5">
                    <Label>Item</Label>
                    <p className="body-sm py-2 text-on-surface">{row.label}</p>
                  </div>
                )}

                <div className="flex items-end gap-2">
                  <div className="flex w-20 shrink-0 flex-col gap-1.5">
                    <Label htmlFor={`edit-item-qty-${row.key}`}>Qty</Label>
                    <Input
                      id={`edit-item-qty-${row.key}`}
                      type="number"
                      min={1}
                      value={row.quantity}
                      onChange={(event) => updateRow(row.key, { quantity: event.target.value })}
                    />
                  </div>
                  <div className="flex w-28 shrink-0 flex-col gap-1.5">
                    <Label htmlFor={`edit-item-price-${row.key}`}>Price</Label>
                    <Input
                      id={`edit-item-price-${row.key}`}
                      type="number"
                      value={row.unitPrice}
                      onChange={(event) => updateRow(row.key, { unitPrice: event.target.value })}
                    />
                  </div>
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    aria-label="Remove item"
                    onClick={() => removeRow(row.key)}
                  >
                    <Trash2 className="size-4" />
                  </Button>
                </div>
              </div>
            </div>
          ))}

          <Button
            type="button"
            variant="outline"
            size="sm"
            className="w-fit"
            onClick={addBlankRow}
          >
            <Plus className="size-4" />
            Add Item
          </Button>

          <div className="flex items-center justify-between border-t border-border pt-3">
            <span className="label-md text-on-surface">Total</span>
            <span className="headline-sm text-on-surface">{formatCurrency(total)}</span>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Add Extra Meal</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col gap-4">
          <p className="body-sm text-on-surface-variant">
            Pick a date, meal type, quantity and price — it&apos;s added above as a line item.
          </p>

          <div className="grid grid-cols-2 gap-3">
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="new-item-date">Date</Label>
              <DatePicker id="new-item-date" value={newItemDate} onChange={setNewItemDate} />
            </div>
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="new-item-meal-type">Meal Type</Label>
              <MealTypeSelect id="new-item-meal-type" value={newItemMealType} onChange={setNewItemMealType} />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="new-item-quantity">Quantity</Label>
              <Input
                id="new-item-quantity"
                type="number"
                min={1}
                value={newItemQuantity}
                onChange={(event) => setNewItemQuantity(event.target.value)}
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="new-item-price">Price</Label>
              <div className="relative">
                <span className="body-sm pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-on-surface-variant">
                  ₹
                </span>
                <Input
                  id="new-item-price"
                  type="number"
                  min={0}
                  placeholder="0"
                  value={newItemPrice}
                  onChange={(event) => setNewItemPrice(event.target.value)}
                  className="pl-7"
                />
              </div>
            </div>
          </div>

          <Button
            type="button"
            variant="outline"
            size="sm"
            className="w-fit"
            disabled={!newItemDate || !(Number(newItemPrice) > 0)}
            onClick={addExtraMealItem}
          >
            <Plus className="size-4" />
            Add Item
          </Button>
        </CardContent>
      </Card>

      <div className="flex flex-col gap-2">
        <Button
          className="h-11 w-full"
          disabled={!canSubmit}
          loading={updateInvoiceMutation.isPending}
          onClick={handleSubmit}
        >
          Save Changes
        </Button>
        {submitError && <p className="body-sm text-destructive">{submitError}</p>}
      </div>
    </div>
  );
}
