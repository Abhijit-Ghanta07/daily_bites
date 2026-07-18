"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import { queryKeys } from "@/lib/query-keys";
import {
  deleteUser,
  getStaffForVendor,
  getUser,
  getVendors,
  updateUser,
  type UpdateUserInput,
} from "./edit-user-api";

export function useUserQuery(id: number) {
  return useQuery({
    queryKey: queryKeys.user(id),
    queryFn: () => getUser(id),
    enabled: Number.isFinite(id),
  });
}

export function useVendorsQuery() {
  return useQuery({
    queryKey: queryKeys.users({ role: "VENDOR" }),
    queryFn: getVendors,
  });
}

export function useVendorStaffQuery(vendorId: number, enabled = true) {
  return useQuery({
    queryKey: queryKeys.users({ role: "STAFF", vendorId }),
    queryFn: () => getStaffForVendor(vendorId),
    enabled,
  });
}

export function useUpdateUserMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, input }: { id: number; input: UpdateUserInput }) => updateUser(id, input),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["users"] });
    },
  });
}

export function useDeleteUserMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteUser,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["users"] });
    },
  });
}
