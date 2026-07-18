"use client";

import { useMemo } from "react";

import { useRole } from "@/hooks/useRole";
import { AddCustomerFab } from "./_components/AddCustomerFab";
import { CustomerList } from "./_components/CustomerList";
import { CustomerSearchInput } from "./_components/CustomerSearchInput";
import { CustomerSortDropdown } from "./_components/CustomerSortDropdown";
import { CustomerStatusFilter } from "./_components/CustomerStatusFilter";
import { CustomerSummary } from "./_components/CustomerSummary";
import { useCustomerListFilters } from "./_hooks/useCustomerListFilters";
import { useCustomersQuery, useInvoicesQuery } from "./_query/customers-query";

export default function CustomersPage() {
  const role = useRole();
  // The Overdue tile is derived from invoices, which staff can't read.
  const canSeeInvoices = role === "ADMIN" || role === "VENDOR";

  const { query, setQuery, statusFilter, setStatusFilter, sortBy, setSortBy, filters } =
    useCustomerListFilters();

  // Summary tiles reflect the full customer base regardless of the active
  // filters, so they're fetched separately from the (backend-filtered) list.
  const {
    data: customers,
    isLoading: customersLoading,
    error: customersError,
  } = useCustomersQuery();
  const {
    data: visibleCustomers,
    isLoading: listLoading,
    error: listError,
  } = useCustomersQuery(filters);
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

  const summaryLoading = customersLoading || (canSeeInvoices && invoicesLoading);
  const summaryError = customersError ?? (canSeeInvoices ? invoicesError : null);

  return (
    <div className="flex h-full flex-col p-4">
      {/* Header, filters and summary stay pinned; only the list below scrolls. */}
      <div className="flex flex-col gap-5 pb-5">
        <h1 className="headline-lg-mobile text-on-surface">Customers</h1>

        <CustomerStatusFilter value={statusFilter} onChange={setStatusFilter} />

        <div className="flex gap-2">
          <CustomerSearchInput value={query} onChange={setQuery} />
          <CustomerSortDropdown value={sortBy} onChange={setSortBy} />
        </div>

        {summaryError && (
          <p className="body-sm rounded-lg border border-border bg-card p-4 text-center text-destructive">
            Failed to load customers: {summaryError.message}
          </p>
        )}

        {!summaryError && !summaryLoading && (
          <CustomerSummary
            customers={customers ?? []}
            overdueCount={canSeeInvoices ? overdueCount : null}
          />
        )}
      </div>

      <div className="min-h-0 flex-1 overflow-y-auto pb-4">
        {listError && (
          <p className="body-sm rounded-lg border border-border bg-card p-4 text-center text-destructive">
            Failed to load customers: {listError.message}
          </p>
        )}

        {!listError && listLoading && (
          <p className="body-sm rounded-lg border border-border bg-card p-4 text-center text-on-surface-variant">
            Loading customers…
          </p>
        )}

        {!listError && !listLoading && <CustomerList customers={visibleCustomers ?? []} />}
      </div>

      <AddCustomerFab />
    </div>
  );
}
