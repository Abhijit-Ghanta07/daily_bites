"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { Plus } from "lucide-react";

import { buttonVariants } from "@/components/ui/button";
import { Pagination } from "@/components/ui/pagination";
import { Skeleton } from "@/components/ui/skeleton";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ROUTES } from "@/lib/routes";
import type { Role } from "@/types/auth";
import { UserSearchInput } from "./_components/UserSearchInput";
import { UserSortDropdown } from "./_components/UserSortDropdown";
import { UserTable } from "./_components/UserTable";
import { useUserListFilters } from "./_hooks/useUserListFilters";
import { useUsersQuery } from "./_query/users-query";

const ROLE_FILTERS: { label: string; value: Role | "ALL" }[] = [
  { label: "All", value: "ALL" },
  { label: "Vendors", value: "VENDOR" },
  { label: "Staff", value: "STAFF" },
  { label: "Admins", value: "ADMIN" },
];

const PAGE_SIZE = 10;

export default function UsersPage() {
  const [roleFilter, setRoleFilter] = useState<Role | "ALL">("ALL");
  const [page, setPage] = useState(1);
  const { query, setQuery, sortBy, setSortBy, searchAndSort } = useUserListFilters();

  const { data: users, isLoading, error } = useUsersQuery({
    ...(roleFilter !== "ALL" ? { role: roleFilter } : {}),
    ...searchAndSort,
  });

  const total = users?.length ?? 0;
  const pageCount = Math.max(1, Math.ceil(total / PAGE_SIZE));
  const pagedUsers = useMemo(() => {
    const start = (page - 1) * PAGE_SIZE;
    return (users ?? []).slice(start, start + PAGE_SIZE);
  }, [users, page]);

  function handleRoleFilterChange(value: Role | "ALL") {
    setRoleFilter(value);
    setPage(1);
  }

  function handleQueryChange(value: string) {
    setQuery(value);
    setPage(1);
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="headline-lg-mobile text-foreground lg:headline-lg">
            Vendors &amp; Staff
          </h1>
          <p className="body-sm mt-1 text-muted-foreground">
            {total} account{total === 1 ? "" : "s"} across every role.
          </p>
        </div>
        <Link href={ROUTES.ADMIN.USER_ADD} className={buttonVariants()}>
          <Plus className="size-4" />
          Add Account
        </Link>
      </div>

      <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <Tabs
          value={roleFilter}
          onValueChange={(value) => handleRoleFilterChange(value as Role | "ALL")}
        >
          <TabsList>
            {ROLE_FILTERS.map((filter) => (
              <TabsTrigger key={filter.value} value={filter.value}>
                {filter.label}
              </TabsTrigger>
            ))}
          </TabsList>
        </Tabs>

        <div className="flex gap-2">
          <UserSearchInput value={query} onChange={handleQueryChange} />
          <UserSortDropdown value={sortBy} onChange={setSortBy} />
        </div>
      </div>

      {error && (
        <p className="body-sm rounded-xl border border-border bg-card p-4 text-center text-destructive">
          Failed to load accounts: {error.message}
        </p>
      )}

      {!error && isLoading && (
        <div className="flex flex-col gap-2">
          {Array.from({ length: 6 }).map((_, index) => (
            <Skeleton key={index} className="h-14 w-full rounded-lg" />
          ))}
        </div>
      )}

      {!error && !isLoading && (
        <div className="overflow-hidden rounded-xl border border-border bg-card">
          <UserTable users={pagedUsers} />
          <Pagination
            page={page}
            pageCount={pageCount}
            total={total}
            pageSize={PAGE_SIZE}
            onPageChange={setPage}
          />
        </div>
      )}
    </div>
  );
}
