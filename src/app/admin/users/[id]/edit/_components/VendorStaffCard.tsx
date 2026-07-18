"use client";

import Link from "next/link";
import { ChevronRight, Plus } from "lucide-react";

import { buttonVariants } from "@/components/ui/button";
import {
  Card,
  CardAction,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { getInitials } from "@/lib/customer-display";
import { ROUTES } from "@/lib/routes";
import { cn } from "@/lib/utils";
import type { AdminUser } from "../../../_query/users-api";
import { useVendorStaffQuery } from "../_query/edit-user-query";

type VendorStaffCardProps = {
  vendor: AdminUser;
};

// Shown on a VENDOR account's edit page: the staff working under this
// vendor, with a shortcut to onboard another one already assigned to them.
export function VendorStaffCard({ vendor }: VendorStaffCardProps) {
  const { data: staff, isLoading } = useVendorStaffQuery(vendor.id);

  return (
    <Card>
      <CardHeader>
        <CardTitle>Staff under {vendor.name}</CardTitle>
        <CardAction>
          <Link
            href={`${ROUTES.ADMIN.USER_ADD}?vendorId=${vendor.id}`}
            className={buttonVariants({ size: "sm" })}
          >
            <Plus className="size-4" />
            Add Staff
          </Link>
        </CardAction>
      </CardHeader>
      <CardContent className="flex flex-col gap-3">
        {isLoading ? (
          <p className="body-sm text-on-surface-variant">Loading staff…</p>
        ) : !staff || staff.length === 0 ? (
          <p className="body-sm text-on-surface-variant">
            No staff under this vendor yet.
          </p>
        ) : (
          <div className="rounded-lg border border-border">
            {staff.map((member, index) => (
              <Link
                key={member.id}
                href={ROUTES.ADMIN.USER_EDIT(String(member.id))}
                className={cn(
                  "flex items-center gap-3 p-3 hover:bg-muted",
                  index < staff.length - 1 && "border-b border-border"
                )}
              >
                <div className="label-md flex size-9 shrink-0 items-center justify-center rounded-full bg-secondary-container text-on-secondary-container">
                  {getInitials(member.name)}
                </div>
                <div className="min-w-0 flex-1">
                  <p className="body-md text-on-surface">{member.name}</p>
                  <p className="body-sm truncate text-on-surface-variant">
                    {member.email ?? member.phone ?? "—"}
                  </p>
                </div>
                {!member.isActive && (
                  <span className="label-sm shrink-0 rounded-full bg-error-container px-2.5 py-1 text-on-error-container">
                    Disabled
                  </span>
                )}
                <ChevronRight className="size-4 shrink-0 text-muted-foreground" />
              </Link>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
