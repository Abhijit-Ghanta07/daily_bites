"use client";

import { useRouter } from "next/navigation";
import { LogOut } from "lucide-react";

import { Button } from "@/components/ui/button";
import { ROUTES } from "@/lib/routes";

export function LogoutButton() {
  const router = useRouter();

  return (
    <Button
      variant="destructive"
      className="h-11 w-full"
      onClick={() => router.push(ROUTES.LOGIN)}
    >
      <LogOut className="size-4" />
      Log Out
    </Button>
  );
}
