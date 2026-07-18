"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { ArrowLeft } from "lucide-react";

import { buttonVariants } from "@/components/ui/button";
import { ROUTES } from "@/lib/routes";
import { ApiError } from "@/services/interceptor";
import { EditUserForm } from "./_components/EditUserForm";
import { VendorStaffCard } from "./_components/VendorStaffCard";
import { useUserQuery } from "./_query/edit-user-query";

export default function EditUserPage() {
  const params = useParams<{ id: string }>();
  const userId = Number(params.id);

  const { data: user, isLoading, error } = useUserQuery(userId);

  if (isLoading) {
    return (
      <div className="flex flex-col gap-5 p-4">
        <p className="body-sm text-on-surface-variant">Loading account…</p>
      </div>
    );
  }

  if (error instanceof ApiError && error.statusCode === 404) {
    return (
      <div className="flex flex-col gap-5 p-4">
        <p className="body-sm text-on-surface-variant">
          Account not found.{" "}
          <Link href={ROUTES.ADMIN.USERS} className="text-primary underline">
            Back to vendors & staff
          </Link>
        </p>
      </div>
    );
  }

  if (error || !user) {
    return (
      <div className="flex flex-col gap-5 p-4">
        <p className="body-sm text-destructive">
          Failed to load account{error ? `: ${error.message}` : "."}
        </p>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-5 p-4">
      <div className="flex items-center gap-3">
        <Link
          href={ROUTES.ADMIN.USERS}
          aria-label="Back to vendors & staff"
          className={buttonVariants({ variant: "ghost", size: "icon" })}
        >
          <ArrowLeft className="size-4" />
        </Link>
        <div>
          <h1 className="headline-lg-mobile text-on-surface">Edit Account</h1>
          <p className="body-md text-on-surface-variant">
            Update details, reset the password, or change the role
          </p>
        </div>
      </div>

      {user.role === "VENDOR" && <VendorStaffCard vendor={user} />}

      <EditUserForm user={user} />
    </div>
  );
}
