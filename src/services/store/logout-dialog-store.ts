import { create } from "zustand";

type LogoutDialogState = {
  isOpen: boolean;
  open: () => void;
  close: () => void;
};

// Global so any logout button (Sidebar, NavSheet, TopHeader, profile) can
// request the confirmation dialog without each needing to render its own copy.
export const useLogoutDialogStore = create<LogoutDialogState>((set) => ({
  isOpen: false,
  open: () => set({ isOpen: true }),
  close: () => set({ isOpen: false }),
}));
