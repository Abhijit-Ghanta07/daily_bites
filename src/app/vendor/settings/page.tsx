import Link from "next/link";
import { ArrowLeft } from "lucide-react";

import { buttonVariants } from "@/components/ui/button";
import { ROUTES } from "@/lib/routes";
import { AutomationSettingsCard } from "./_components/AutomationSettingsCard";
import { NotificationsCard } from "./_components/NotificationsCard";

export default function SettingsPage() {
  return (
    <div className="flex flex-col gap-5 p-4">
      <div className="flex items-center gap-3">
        <Link
          href={ROUTES.VENDOR.PROFILE}
          aria-label="Back to profile"
          className={buttonVariants({ variant: "ghost", size: "icon" })}
        >
          <ArrowLeft className="size-4" />
        </Link>
        <h1 className="headline-lg-mobile text-on-surface">Settings</h1>
      </div>

      <AutomationSettingsCard />
      <NotificationsCard />
    </div>
  );
}
