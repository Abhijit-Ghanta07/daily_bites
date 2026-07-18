"use client";

import { useRouter } from "next/navigation";
import { LogOut, Menu, User, Utensils } from "lucide-react";

import { buttonVariants } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useLogout } from "@/hooks/useLogout";
import { useRole } from "@/hooks/useRole";
import { getCommonRoutesForRole } from "@/lib/auth/roles";
import { getInitials } from "@/lib/customer-display";
import { cn } from "@/lib/utils";
import { useAuthStore } from "@/services/store/auth-store";

export function TopHeader({ onMenuClick }: { onMenuClick: () => void }) {
  const router = useRouter();
  const logout = useLogout();
  const routes = getCommonRoutesForRole(useRole());
  const userName = useAuthStore((state) => state.user?.name);

  return (
    <header className="sticky top-0 z-40 flex h-14 items-center justify-between border-b border-border bg-surface-container-lowest px-4 print:hidden">
      <div className="flex items-center gap-2">
        <button
          type="button"
          aria-label="Open menu"
          onClick={onMenuClick}
          className={cn(buttonVariants({ variant: "ghost", size: "icon" }), "md:hidden")}
        >
          <Menu />
        </button>
        <span className="flex items-center gap-2 md:hidden">
          <Utensils className="size-4.5 shrink-0 text-primary" />
          <span className="headline-sm text-primary">Daily Bites</span>
        </span>
      </div>

      <DropdownMenu>
        <DropdownMenuTrigger
          aria-label="Account"
          className="label-sm flex size-8 shrink-0 items-center justify-center rounded-full bg-secondary-container text-on-secondary-container outline-none transition-opacity hover:opacity-80 focus-visible:ring-3 focus-visible:ring-ring/50 aria-expanded:opacity-80"
        >
          {userName ? getInitials(userName) : <User className="size-4" />}
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end">
          <DropdownMenuItem onClick={() => router.push(routes.PROFILE)}>
            <User className="size-4" />
            Profile
          </DropdownMenuItem>
          <DropdownMenuItem variant="destructive" onClick={logout}>
            <LogOut className="size-4" />
            Log Out
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </header>
  );
}
