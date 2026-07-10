"use client";

import Link from "next/link";
import { useRouter, usePathname } from "next/navigation";
import { LogOut } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetFooter,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { ALL_NAV_ITEMS, getActiveNavHref } from "@/lib/nav-items";
import { ROUTES } from "@/lib/routes";
import { cn } from "@/lib/utils";

export function NavSheet({
  open,
  onOpenChange,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const activeHref = getActiveNavHref(pathname, ALL_NAV_ITEMS);

  function logout() {
    onOpenChange(false);
    router.push(ROUTES.LOGIN);
  }

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent side="left">
        <SheetHeader>
          <SheetTitle>Daily Bites</SheetTitle>
        </SheetHeader>

        <nav className="flex flex-col gap-1 px-2">
          {ALL_NAV_ITEMS.map((item) => {
            const active = item.href === activeHref;
            const Icon = item.icon;

            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => onOpenChange(false)}
                className={cn(
                  "body-md flex items-center gap-3 rounded-md px-3 py-2",
                  active
                    ? "bg-primary-container/10 text-primary"
                    : "text-on-surface-variant hover:bg-accent hover:text-on-surface"
                )}
              >
                <Icon className="size-5" />
                {item.label}
              </Link>
            );
          })}
        </nav>

        <SheetFooter>
          <Button variant="destructive" className="h-11 w-full" onClick={logout}>
            <LogOut className="size-4" />
            Log Out
          </Button>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  );
}
