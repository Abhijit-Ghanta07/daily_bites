"use client";

import { useRouter } from "next/navigation";
import { LogOut, Menu, User, UserRound } from "lucide-react";

import { buttonVariants } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { ROUTES } from "@/lib/routes";
import { cn } from "@/lib/utils";

export function TopHeader({ onMenuClick }: { onMenuClick: () => void }) {
  const router = useRouter();

  return (
    <header className="sticky top-0 z-40 flex h-14 items-center justify-between border-b border-border bg-surface-container-lowest px-4">
      <div className="flex items-center gap-2">
        <button
          type="button"
          aria-label="Open menu"
          onClick={onMenuClick}
          className={cn(buttonVariants({ variant: "ghost", size: "icon" }), "md:hidden")}
        >
          <Menu />
        </button>
        <span className="headline-sm text-on-surface md:hidden">Daily Bites</span>
      </div>

      <DropdownMenu>
        <DropdownMenuTrigger
          aria-label="Account"
          className={buttonVariants({ variant: "ghost", size: "icon" })}
        >
          <UserRound />
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end">
          <DropdownMenuItem onClick={() => router.push(ROUTES.PROFILE)}>
            <User className="size-4" />
            Profile
          </DropdownMenuItem>
          <DropdownMenuItem
            variant="destructive"
            onClick={() => router.push(ROUTES.LOGIN)}
          >
            <LogOut className="size-4" />
            Log Out
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </header>
  );
}
