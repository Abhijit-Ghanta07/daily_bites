import { Skeleton } from "@/components/ui/skeleton";

// Generic fallback shown by each role segment's loading.tsx during
// navigation — before the destination page mounts and takes over with its
// own (more specific) skeleton state.
export function PageLoadingSkeleton() {
  return (
    <div className="flex flex-col gap-5 p-4">
      <div className="flex items-center justify-between gap-3">
        <Skeleton className="h-7 w-40" />
        <Skeleton className="h-9 w-24 rounded-lg" />
      </div>
      <Skeleton className="h-10 w-full rounded-lg" />
      <div className="flex flex-col gap-3">
        {Array.from({ length: 4 }).map((_, index) => (
          <Skeleton key={index} className="h-20 w-full rounded-lg" />
        ))}
      </div>
    </div>
  );
}
