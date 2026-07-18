"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import { queryKeys } from "@/lib/query-keys";
import { createUser, getVendors } from "./create-user-api";

export function useVendorsQuery() {
  return useQuery({
    queryKey: queryKeys.users({ role: "VENDOR" }),
    queryFn: getVendors,
  });
}

export function useCreateUserMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createUser,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["users"] });
    },
  });
}
