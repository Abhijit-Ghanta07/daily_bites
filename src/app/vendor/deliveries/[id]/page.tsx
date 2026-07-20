"use client";

import Link from "next/link";
import { useParams } from "next/navigation";

import { Skeleton } from "@/components/ui/skeleton";
import { ROUTES } from "@/lib/routes";
import { ApiError } from "@/services/interceptor";
import { DeliveryDetailsHeader } from "./_components/DeliveryDetailsHeader";
import { DeliveryExtraMealCard } from "./_components/DeliveryExtraMealCard";
import { DeliveryInfoCard } from "./_components/DeliveryInfoCard";
import { DeliveryMealPlanCard } from "./_components/DeliveryMealPlanCard";
import { DeliveryNotesCard } from "./_components/DeliveryNotesCard";
import {
  useCustomerQuery,
  useDeliveryLogDetailQuery,
  useExtraMealsForCustomerQuery,
  useMealPlansQuery,
} from "./_query/delivery-details-query";

export default function DeliveryDetailsPage() {
  const params = useParams<{ id: string }>();
  const deliveryId = Number(params.id);

  const { data: delivery, isLoading, error } = useDeliveryLogDetailQuery(deliveryId);
  const { data: customer } = useCustomerQuery(delivery?.customerId ?? 0);
  const { data: mealPlans } = useMealPlansQuery();
  const { data: extraMeals } = useExtraMealsForCustomerQuery(
    delivery?.customerId ?? 0,
    delivery?.date ?? ""
  );

  const mealPlan = mealPlans?.find((plan) => plan.mealType === delivery?.mealType);

  if (isLoading) {
    return (
      <div className="flex flex-col gap-5 p-4">
        <div className="flex items-center gap-3">
          <Skeleton className="size-8 rounded-md" />
          <Skeleton className="h-6 w-32" />
        </div>
        <Skeleton className="h-28 w-full rounded-lg" />
        <Skeleton className="h-40 w-full rounded-lg" />
      </div>
    );
  }

  if (error instanceof ApiError && error.statusCode === 404) {
    return (
      <div className="flex flex-col gap-5 p-4">
        <p className="body-sm text-on-surface-variant">
          Delivery not found.{" "}
          <Link href={ROUTES.VENDOR.DELIVERIES} className="text-primary underline">
            Back to deliveries
          </Link>
        </p>
      </div>
    );
  }

  if (error || !delivery) {
    return (
      <div className="flex flex-col gap-5 p-4">
        <p className="body-sm text-destructive">
          Failed to load delivery{error ? `: ${error.message}` : "."}
        </p>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-5 p-4">
      <DeliveryDetailsHeader delivery={delivery} />
      <DeliveryInfoCard delivery={delivery} customer={customer} />
      {mealPlan && <DeliveryMealPlanCard plan={mealPlan} />}
      {extraMeals && extraMeals.length > 0 && <DeliveryExtraMealCard extraMeals={extraMeals} />}
      <DeliveryNotesCard delivery={delivery} />
    </div>
  );
}
