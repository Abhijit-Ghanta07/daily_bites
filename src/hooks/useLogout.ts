"use client";

import { useLogoutDialogStore } from "@/services/store/logout-dialog-store";

// Returns a function that opens the shared logout confirmation dialog
// (rendered once in DashboardShell) rather than logging out immediately —
// every logout button/menu item in the app calls this.
export function useLogout() {
  return useLogoutDialogStore((state) => state.open);
}
