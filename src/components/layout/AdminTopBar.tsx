"use client";

import { useRouter } from "next/navigation";
import { LogOut, Menu, Settings, ShieldCheck, User } from "lucide-react";

import { buttonVariants } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useLogout } from "@/hooks/useLogout";
import { ROUTES } from "@/lib/routes";
import { getInitials } from "@/lib/customer-display";
import { cn } from "@/lib/utils";
import { useAuthStore } from "@/services/store/auth-store";

export function AdminTopBar({ onMenuClick }: { onMenuClick: () => void }) {
  const router = useRouter();
  const logout = useLogout();
  const userName = useAuthStore((state) => state.user?.name);

  return (
    <header className="sticky top-0 z-40 flex h-14 items-center justify-between border-b border-border bg-surface-container-lowest px-4 md:px-8 print:hidden">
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
          <ShieldCheck className="size-4.5 shrink-0 text-primary" />
          <span className="headline-sm text-primary">Admin Console</span>
        </span>
      </div>

      <DropdownMenu>
        <DropdownMenuTrigger
          aria-label="Account"
          className="flex items-center gap-2 rounded-full py-1 pr-3 pl-1 outline-none transition-colors hover:bg-accent focus-visible:ring-3 focus-visible:ring-ring/50 aria-expanded:bg-accent"
        >
          <span className="label-sm flex size-7 shrink-0 items-center justify-center rounded-full bg-secondary-container text-on-secondary-container">
            {userName ? getInitials(userName) : <User className="size-4" />}
          </span>
          <span className="label-md hidden text-foreground sm:inline">{userName}</span>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end">
          <DropdownMenuItem onClick={() => router.push(ROUTES.VENDOR.PROFILE)}>
            <User className="size-4" />
            Profile
          </DropdownMenuItem>
          <DropdownMenuItem onClick={() => router.push(ROUTES.VENDOR.SETTINGS)}>
            <Settings className="size-4" />
            Settings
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
