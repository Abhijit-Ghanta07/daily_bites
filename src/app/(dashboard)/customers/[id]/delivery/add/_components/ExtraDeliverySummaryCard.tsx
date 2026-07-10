import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import type { MealType } from "@/types/delivery";

type ExtraDeliverySummaryCardProps = {
  customerName: string;
  mealType: MealType;
  date: string;
  isSubmitting: boolean;
  onConfirm: () => void;
};

export function ExtraDeliverySummaryCard({
  customerName,
  mealType,
  date,
  isSubmitting,
  onConfirm,
}: ExtraDeliverySummaryCardProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Summary</CardTitle>
      </CardHeader>
      <CardContent className="flex flex-col gap-3">
        <div className="flex items-center justify-between">
          <span className="body-sm text-on-surface-variant">Customer</span>
          <span className="body-md text-on-surface">{customerName}</span>
        </div>
        <div className="flex items-center justify-between">
          <span className="body-sm text-on-surface-variant">Meal Type</span>
          <span className="body-md text-on-surface">{mealType}</span>
        </div>
        <div className="flex items-center justify-between">
          <span className="body-sm text-on-surface-variant">Date</span>
          <span className="body-md text-on-surface">{date || "—"}</span>
        </div>

        <Button
          className="mt-2 h-11 w-full"
          disabled={!date || isSubmitting}
          onClick={onConfirm}
        >
          Add Extra Delivery
        </Button>
      </CardContent>
    </Card>
  );
}
