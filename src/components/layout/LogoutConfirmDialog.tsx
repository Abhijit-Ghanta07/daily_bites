"use client";

import { useQueryClient } from "@tanstack/react-query";
import { useRouter } from "next/navigation";

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { ROUTES } from "@/lib/routes";
import { useAuthStore } from "@/services/store/auth-store";
import { useLogoutDialogStore } from "@/services/store/logout-dialog-store";

// Mounted once in DashboardShell — every logout trigger in the app just
// opens this via useLogout(); the actual session teardown happens here,
// only once the vendor/staff/admin confirms.
export function LogoutConfirmDialog() {
  const router = useRouter();
  const queryClient = useQueryClient();
  const clearSession = useAuthStore((state) => state.clearSession);
  const isOpen = useLogoutDialogStore((state) => state.isOpen);
  const close = useLogoutDialogStore((state) => state.close);

  function confirmLogout() {
    clearSession();
    // Drop all cached server data so the next login starts fresh.
    queryClient.clear();
    close();
    router.push(ROUTES.AUTH.LOGIN);
  }

  return (
    <AlertDialog open={isOpen} onOpenChange={(open) => !open && close()}>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Log out of Daily Bites?</AlertDialogTitle>
          <AlertDialogDescription>
            You&apos;ll need to sign in again to access your dashboard.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Cancel</AlertDialogCancel>
          <AlertDialogAction variant="destructive" onClick={confirmLogout}>
            Log out
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
