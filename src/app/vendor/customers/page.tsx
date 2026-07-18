"use client";

import { useMemo, useState } from "react";

import { useRole } from "@/hooks/useRole";
import { AddCustomerFab } from "./_components/AddCustomerFab";
import { CustomerList } from "./_components/CustomerList";
import { CustomerSearchInput } from "./_components/CustomerSearchInput";
import { CustomerSummary } from "./_components/CustomerSummary";
import { useCustomersQuery, useInvoicesQuery } from "./_query/customers-query";

export default function CustomersPage() {
  const [query, setQuery] = useState("");
  const role = useRole();
  // The Overdue tile is derived from invoices, which staff can't read.
  const canSeeInvoices = role === "ADMIN" || role === "VENDOR";

  const {
    data: customers,
    isLoading: customersLoading,
    error: customersError,
  } = useCustomersQuery();
  const {
    data: invoices,
    isLoading: invoicesLoading,
    error: invoicesError,
  } = useInvoicesQuery(canSeeInvoices);

  const overdueCount = useMemo(() => {
    if (!invoices) return 0;
    const overdueCustomerIds = new Set(
      invoices
        .filter(
          (invoice) =>
            invoice.status === "UNPAID" && new Date(invoice.periodEnd) < new Date()
        )
        .map((invoice) => invoice.customerId)
    );
    return overdueCustomerIds.size;
  }, [invoices]);

  const filtered = (customers ?? []).filter((customer) =>
    customer.name.toLowerCase().includes(query.toLowerCase())
  );

  const loading = customersLoading || (canSeeInvoices && invoicesLoading);
  const error = customersError ?? (canSeeInvoices ? invoicesError : null);

  return (
    <div className="flex flex-col gap-5 p-4">
      <div>
        <h1 className="headline-lg-mobile text-on-surface">Customers</h1>
        <p className="body-md text-on-surface-variant">
          Manage your meal delivery customers
        </p>
      </div>

      <CustomerSearchInput value={query} onChange={setQuery} />

      {error && (
        <p className="body-sm rounded-lg border border-border bg-card p-4 text-center text-destructive">
          Failed to load customers: {error.message}
        </p>
      )}

      {!error && loading && (
        <p className="body-sm rounded-lg border border-border bg-card p-4 text-center text-on-surface-variant">
          Loading customers…
        </p>
      )}

      {!error && !loading && (
        <>
          <CustomerSummary
            customers={customers ?? []}
            overdueCount={canSeeInvoices ? overdueCount : null}
          />
          <CustomerList customers={filtered} />
        </>
      )}

      <AddCustomerFab />
    </div>
  );
}
