"use client";

import { LogOut } from "lucide-react";

import { Button } from "@/components/ui/button";
import { useLogout } from "@/hooks/useLogout";

export function LogoutButton() {
  const logout = useLogout();

  return (
    <Button variant="destructive" className="h-11 w-full" onClick={logout}>
      <LogOut className="size-4" />
      Log Out
    </Button>
  );
}
