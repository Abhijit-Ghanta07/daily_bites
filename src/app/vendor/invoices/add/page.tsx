"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft } from "lucide-react";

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

export default function AddInvoicePage() {
  const router = useRouter();

  const { data: customers, isLoading: customersLoading } = useCustomersQuery();
  const generateInvoiceMutation = useGenerateInvoiceMutation();

  const [customerId, setCustomerId] = useState<number | "">("");
  const [periodStart, setPeriodStart] = useState("");
  const [periodEnd, setPeriodEnd] = useState("");

  async function handleSubmit() {
    if (!customerId || !periodStart || !periodEnd) return;

    try {
      await generateInvoiceMutation.mutateAsync({ customerId, periodStart, periodEnd });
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
        <div>
          <h1 className="headline-lg-mobile text-on-surface">
            Generate Invoice
          </h1>
          <p className="body-md text-on-surface-variant">
            Bill a customer for a subscription period
          </p>
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Invoice Details</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col gap-4">
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="invoice-customer">Customer</Label>
            <select
              id="invoice-customer"
              value={customerId}
              disabled={customersLoading}
              onChange={(event) =>
                setCustomerId(
                  event.target.value ? Number(event.target.value) : ""
                )
              }
              className="h-11 w-full rounded-lg border border-input bg-muted px-3.5 py-2.5 text-base outline-none transition-colors focus-visible:border-ring focus-visible:bg-background focus-visible:ring-3 focus-visible:ring-ring/50 disabled:pointer-events-none disabled:opacity-50 md:text-sm dark:bg-input/30"
            >
              <option value="">
                {customersLoading ? "Loading customers…" : "Select a customer"}
              </option>
              {(customers ?? []).map((customer) => (
                <option key={customer.id} value={customer.id}>
                  {customer.name}
                </option>
              ))}
            </select>
          </div>

          <div className="flex flex-col gap-1.5">
            <Label htmlFor="invoice-period-start">Period Start</Label>
            <Input
              id="invoice-period-start"
              type="date"
              value={periodStart}
              onChange={(event) => setPeriodStart(event.target.value)}
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <Label htmlFor="invoice-period-end">Period End</Label>
            <Input
              id="invoice-period-end"
              type="date"
              value={periodEnd}
              onChange={(event) => setPeriodEnd(event.target.value)}
            />
          </div>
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
