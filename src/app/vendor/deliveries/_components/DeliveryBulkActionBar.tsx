import { X } from "lucide-react";

import { Button } from "@/components/ui/button";
import { formatDeliveryStatus } from "@/types/delivery";
import type { DeliveryStatus } from "@/types/delivery";
import type { BulkActionGroup } from "../_hooks/useDeliverySelection";

type DeliveryBulkActionBarProps = {
  selectedCount: number;
  groups: BulkActionGroup[];
  cancellableIds: number[];
  onApply: (status: DeliveryStatus, ids: number[]) => void;
  onClear: () => void;
  isPending?: boolean;
};

// Floats above the content (and the mobile bottom nav) instead of sitting
// inline in the list, so it stays reachable while scrolling a long list.
export function DeliveryBulkActionBar({
  selectedCount,
  groups,
  cancellableIds,
  onApply,
  onClear,
  isPending,
}: DeliveryBulkActionBarProps) {
  return (
    <div className="fixed inset-x-4 bottom-20 z-40 md:inset-x-auto md:right-6 md:bottom-6">
      <div className="mx-auto flex max-w-md flex-wrap items-center gap-2 rounded-2xl border border-border bg-card p-2 pl-4 shadow-lg">
        <span className="label-md shrink-0 text-on-surface">{selectedCount} selected</span>

        <div className="flex flex-1 flex-wrap items-center justify-end gap-2">
          {groups.length === 0 && cancellableIds.length === 0 ? (
            <span className="label-sm text-on-surface-variant">No action available</span>
          ) : (
            <>
              {groups.map((group) => (
                <Button
                  key={group.status}
                  size="sm"
                  loading={isPending}
                  onClick={() => onApply(group.status, group.ids)}
                >
                  Mark {formatDeliveryStatus(group.status)} ({group.ids.length})
                </Button>
              ))}
              {cancellableIds.length > 0 && (
                <Button
                  size="sm"
                  variant="destructive"
                  loading={isPending}
                  onClick={() => onApply("CANCELLED", cancellableIds)}
                >
                  Cancel ({cancellableIds.length})
                </Button>
              )}
            </>
          )}
          <Button size="icon-sm" variant="ghost" aria-label="Clear selection" onClick={onClear}>
            <X className="size-4" />
          </Button>
        </div>
      </div>
    </div>
  );
}
