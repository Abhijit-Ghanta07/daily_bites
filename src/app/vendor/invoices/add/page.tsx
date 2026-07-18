"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, Plus, Trash2 } from "lucide-react";

import { CustomerCombobox } from "@/components/common/CustomerCombobox";
import { DatePicker } from "@/components/common/DatePicker";
import { Button, buttonVariants } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ROUTES } from "@/lib/routes";
import { ApiError } from "@/services/interceptor";
import {
  useCustomersQuery,
  useGenerateInvoiceMutation,
} from "./_query/generate-invoice-query";

function formatCurrency(amount: number) {
  return `₹${amount.toLocaleString("en-IN")}`;
}

type CustomItemRow = {
  key: string;
  description: string;
  amount: string;
};

let rowKeySeq = 0;
function createRow(): CustomItemRow {
  rowKeySeq += 1;
  return { key: `item-${rowKeySeq}`, description: "", amount: "" };
}

export default function AddInvoicePage() {
  const router = useRouter();

  const { data: customers, isLoading: customersLoading } = useCustomersQuery();
  const generateInvoiceMutation = useGenerateInvoiceMutation();

  const [customerId, setCustomerId] = useState<number | "">("");
  const [periodStart, setPeriodStart] = useState("");
  const [periodEnd, setPeriodEnd] = useState("");
  const [customItems, setCustomItems] = useState<CustomItemRow[]>([]);

  function addCustomItem() {
    setCustomItems((rows) => [...rows, createRow()]);
  }

  function updateCustomItem(key: string, patch: Partial<Pick<CustomItemRow, "description" | "amount">>) {
    setCustomItems((rows) => rows.map((row) => (row.key === key ? { ...row, ...patch } : row)));
  }

  function removeCustomItem(key: string) {
    setCustomItems((rows) => rows.filter((row) => row.key !== key));
  }

  const parsedCustomItems = customItems
    .map((row) => ({ description: row.description.trim(), amount: Number(row.amount) }))
    .filter((row) => row.description.length > 0 && Number.isFinite(row.amount) && row.amount !== 0);

  const customItemsTotal = parsedCustomItems.reduce((sum, row) => sum + row.amount, 0);

  async function handleSubmit() {
    if (!customerId || !periodStart || !periodEnd) return;

    try {
      await generateInvoiceMutation.mutateAsync({
        customerId,
        periodStart,
        periodEnd,
        customItems: parsedCustomItems.length > 0 ? parsedCustomItems : undefined,
      });
      router.push(ROUTES.VENDOR.INVOICES);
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
          <CardTitle>Additional Items</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col gap-3">
          <p className="body-sm text-on-surface-variant">
            Optional extra charges or adjustments, billed on top of the subscription and extra
            meals for this period.
          </p>

          {customItems.map((row) => (
            <div key={row.key} className="flex items-end gap-2">
              <div className="flex flex-1 flex-col gap-1.5">
                <Label htmlFor={`item-desc-${row.key}`}>Description</Label>
                <Input
                  id={`item-desc-${row.key}`}
                  placeholder="e.g. Late delivery fee"
                  value={row.description}
                  onChange={(event) => updateCustomItem(row.key, { description: event.target.value })}
                />
              </div>
              <div className="flex w-28 shrink-0 flex-col gap-1.5">
                <Label htmlFor={`item-amount-${row.key}`}>Price</Label>
                <Input
                  id={`item-amount-${row.key}`}
                  type="number"
                  placeholder="0"
                  value={row.amount}
                  onChange={(event) => updateCustomItem(row.key, { amount: event.target.value })}
                />
              </div>
              <Button
                type="button"
                variant="ghost"
                size="icon"
                aria-label="Remove item"
                onClick={() => removeCustomItem(row.key)}
              >
                <Trash2 className="size-4" />
              </Button>
            </div>
          ))}

          <Button
            type="button"
            variant="outline"
            size="sm"
            className="w-fit"
            onClick={addCustomItem}
          >
            <Plus className="size-4" />
            Add Item
          </Button>

          {parsedCustomItems.length > 0 && (
            <div className="flex items-center justify-between border-t border-border pt-3">
              <span className="label-md text-on-surface">Additional items total</span>
              <span className="body-md text-on-surface">{formatCurrency(customItemsTotal)}</span>
            </div>
          )}
        </CardContent>
      </Card>

      <div className="flex flex-col gap-2">
        <Button
          className="h-11 w-full"
          disabled={!canSubmit}
          onClick={handleSubmit}
        >
          {isSubmitting ? "Generating…" : "Generate Invoice"}
        </Button>
        {error && <p className="body-sm text-destructive">{error}</p>}
      </div>
    </div>
  );
}
