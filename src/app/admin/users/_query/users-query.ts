"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import { queryKeys } from "@/lib/query-keys";
import { deleteUser, getUsers, type GetUsersFilters } from "./users-api";

export function useUsersQuery(filters: GetUsersFilters = {}) {
  return useQuery({
    queryKey: queryKeys.users(filters),
    queryFn: () => getUsers(filters),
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
