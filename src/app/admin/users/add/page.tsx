import { Suspense } from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

import { buttonVariants } from "@/components/ui/button";
import { ROUTES } from "@/lib/routes";
import { AddUserForm } from "./_components/AddUserForm";

export default function AddUserPage() {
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
          <h1 className="headline-lg-mobile text-on-surface">Onboard Account</h1>
          <p className="body-md text-on-surface-variant">
            Create a vendor, staff, or admin login
          </p>
        </div>
      </div>

      {/* Suspense boundary: the form reads ?vendorId= via useSearchParams
          (prefilled when arriving from a vendor's "Add Staff" shortcut). */}
      <Suspense>
        <AddUserForm />
      </Suspense>
    </div>
  );
}
