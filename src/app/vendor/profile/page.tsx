import Link from "next/link";
import { Settings } from "lucide-react";

import { buttonVariants } from "@/components/ui/button";
import { ROUTES } from "@/lib/routes";
import { ChangePasswordCard } from "./_components/ChangePasswordCard";
import { LogoutButton } from "./_components/LogoutButton";
import { PersonalInfoCard } from "./_components/PersonalInfoCard";

export default function ProfilePage() {
  return (
    <div className="flex flex-col gap-5 p-4">
      <div className="flex items-center justify-between gap-3">
        <h1 className="headline-lg-mobile text-on-surface">Profile</h1>
        <Link
          href={ROUTES.VENDOR.SETTINGS}
          className={buttonVariants({ variant: "outline", size: "sm" })}
        >
          <Settings className="size-4" />
          Settings
        </Link>
      </div>

      <PersonalInfoCard />
      <ChangePasswordCard />
      <LogoutButton />
    </div>
  );
}
