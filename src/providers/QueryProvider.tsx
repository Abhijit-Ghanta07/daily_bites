"use client";

import { useState } from "react";
import { MutationCache, QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { toast } from "sonner";

import { ApiError } from "@/services/interceptor";

export function QueryProvider({ children }: { children: React.ReactNode }) {
  // Created lazily in state so the client survives re-renders but is never
  // shared between users/requests during SSR.
  const [queryClient] = useState(
    () =>
      new QueryClient({
        defaultOptions: {
          queries: {
            staleTime: 30_000,
            retry: 1,
            refetchOnWindowFocus: false,
          },
        },
        // Every mutation in the app (form submits, status updates, bulk
        // actions) surfaces its failure here — a single place instead of
        // wiring a toast call into each individual useMutation.
        mutationCache: new MutationCache({
          onError: (error) => {
            toast.error(
              error instanceof ApiError ? error.message : "Something went wrong. Please try again."
            );
          },
        }),
      })
  );

  return <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>;
}
