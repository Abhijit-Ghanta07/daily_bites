"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, Plus, Trash2 } from "lucide-react";

import { CustomerCombobox } from "@/components/common/CustomerCombobox";
import { DatePicker } from "@/components/common/DatePicker";
import { MealTypeSelect } from "@/components/common/MealTypeSelect";
import { Button, buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ROUTES } from "@/lib/routes";
import { ApiError } from "@/services/interceptor";
import type { MealType } from "@/types/delivery";
import {
  useCustomersQuery,
  useGenerateInvoiceMutation,
} from "./_query/generate-invoice-query";

function formatCurrency(amount: number) {
  return `₹${amount.toLocaleString("en-IN")}`;
}

function getTodayDate() {
  return new Date().toISOString().slice(0, 10);
}

type ItemRow = {
  key: string;
  mealType: MealType;
  date: string;
  unitPrice: string;
  quantity: string;
  notes: string;
};

let rowKeySeq = 0;
function nextKey() {
  rowKeySeq += 1;
  return `item-${rowKeySeq}`;
}

export default function AddInvoicePage() {
  const router = useRouter();

  const { data: customers, isLoading: customersLoading } = useCustomersQuery();
  const generateInvoiceMutation = useGenerateInvoiceMutation();

  const [customerId, setCustomerId] = useState<number | "">("");
  const [periodStart, setPeriodStart] = useState("");
  const [periodEnd, setPeriodEnd] = useState("");
  const [rows, setRows] = useState<ItemRow[]>([]);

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

  // Adds a blank row straight into the list, editable in place — same
  // pattern as the edit-invoice page's inline "Add Item".
  function addBlankRow() {
    setRows((current) => [
      ...current,
      {
        key: nextKey(),
        mealType: newItemMealType,
        date: getTodayDate(),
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
        mealType: newItemMealType,
        date: newItemDate,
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
    .filter((row) => Number.isFinite(row.unitPrice) && row.unitPrice > 0 && row.quantity > 0);

  const itemsTotal = parsedRows.reduce((sum, row) => sum + row.total, 0);

  async function handleSubmit() {
    if (!customerId || !periodStart || !periodEnd) return;

    try {
      const invoice = await generateInvoiceMutation.mutateAsync({
        customerId,
        periodStart,
        periodEnd,
        customItems:
          parsedRows.length > 0
            ? parsedRows.map((row) => ({
                date: row.date,
                mealType: row.mealType,
                quantity: row.quantity,
                price: row.unitPrice,
                notes: row.notes.trim() || undefined,
              }))
            : undefined,
      });
      router.push(ROUTES.VENDOR.INVOICE_DETAILS(String(invoice.id)));
    } catch {
      // error state is surfaced via generateInvoiceMutation.error below
    }
  }

  const isSubmitting = generateInvoiceMutation.isPending;
  const error = generateInvoiceMutation.error
    ? generateInvoiceMutation.error instanceof ApiError
      ? generateInvoiceMutation.error.message
      : "Something went wrong. Please try again."
    : null;

  const canSubmit =
    !!customerId && !!periodStart && !!periodEnd && !isSubmitting;

  return (
    <div className="flex flex-col gap-5 p-4">
      <div className="flex items-center gap-3">
        <Link
          href={ROUTES.VENDOR.INVOICES}
          aria-label="Back to invoices"
          className={buttonVariants({ variant: "ghost", size: "icon" })}
        >
          <ArrowLeft className="size-4" />
        </Link>
        <h1 className="headline-lg-mobile text-on-surface">Generate Invoice</h1>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Invoice Details</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col gap-4">
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="invoice-customer">Customer</Label>
            <CustomerCombobox
              id="invoice-customer"
              customers={customers ?? []}
              value={customerId}
              onChange={setCustomerId}
              loading={customersLoading}
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="invoice-period-start">Period Start</Label>
              <DatePicker
                id="invoice-period-start"
                value={periodStart}
                onChange={setPeriodStart}
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <Label htmlFor="invoice-period-end">Period End</Label>
              <DatePicker
                id="invoice-period-end"
                value={periodEnd}
                onChange={setPeriodEnd}
              />
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Line Items</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col gap-3">
          <p className="body-sm text-on-surface-variant">
            The subscription and any already-logged extra meals for this period are billed
            automatically — add guest meals or ad-hoc charges below.
          </p>

          {rows.length === 0 ? (
            <p className="body-sm rounded-lg border border-border bg-card p-4 text-center text-on-surface-variant">
              No extra line items added yet.
            </p>
          ) : (
            rows.map((row) => (
              <div key={row.key} className="flex flex-col gap-2 rounded-lg border border-border p-3">
                <div className="flex flex-col gap-2 sm:flex-row sm:items-end">
                  <div className="flex flex-1 flex-col gap-1.5">
                    <Label htmlFor={`item-date-${row.key}`}>Date</Label>
                    <DatePicker
                      id={`item-date-${row.key}`}
                      value={row.date}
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

                  <div className="flex items-end gap-2">
                    <div className="flex w-20 shrink-0 flex-col gap-1.5">
                      <Label htmlFor={`item-qty-${row.key}`}>Qty</Label>
                      <Input
                        id={`item-qty-${row.key}`}
                        type="number"
                        min={1}
                        value={row.quantity}
                        onChange={(event) => updateRow(row.key, { quantity: event.target.value })}
                      />
                    </div>
                    <div className="flex w-28 shrink-0 flex-col gap-1.5">
                      <Label htmlFor={`item-price-${row.key}`}>Price</Label>
                      <Input
                        id={`item-price-${row.key}`}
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
            ))
          )}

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

          {parsedRows.length > 0 && (
            <div className="flex items-center justify-between border-t border-border pt-3">
              <span className="label-md text-on-surface">Line items total</span>
              <span className="body-md text-on-surface">{formatCurrency(itemsTotal)}</span>
            </div>
          )}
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
          loading={isSubmitting}
          onClick={handleSubmit}
        >
          Generate Invoice
        </Button>
        {error && <p className="body-sm text-destructive">{error}</p>}
      </div>
    </div>
  );
}
