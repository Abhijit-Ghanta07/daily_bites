import { authApi, unwrap } from "@/services/interceptor";
import type { Delivery, DeliveryStatus, MealType } from "@/types/delivery";
import type { ExtraMeal } from "@/types/extra-meal";

export type UpdateDeliveryLogInput = {
  status: DeliveryStatus;
  notes?: string;
};

// The backend nests the customer relation rather than denormalizing
// name/address, so responses are mapped into the frontend's flat Delivery
// shape here. NOTE: the dashboard route declares the same fetcher with the
// same query key — the two share one cache entry, so this returned shape
// must stay identical between them.
type RawDeliveryLog = Omit<Delivery, "customerName" | "address"> & {
  customer: { name: string; address: string | null };
};

const toDelivery = (raw: RawDeliveryLog): Delivery => ({
  ...raw,
  customerName: raw.customer.name,
  address: raw.customer.address,
});

export type DailyChecklist = Record<MealType, Delivery[]>;

export const getChecklistForDate = async (date: string) => {
  const raw = await unwrap<Record<MealType, RawDeliveryLog[]>>(
    authApi.get("/delivery-logs", { params: { date } })
  );
  return Object.fromEntries(
    (Object.entries(raw) as [MealType, RawDeliveryLog[]][]).map(([mealType, logs]) => [
      mealType,
      logs.map(toDelivery),
    ])
  ) as DailyChecklist;
};

// The backend's PATCH response doesn't include the customer relation, so this
// omits customerName/address rather than lying about them.
export const updateDeliveryLog = (id: number, input: UpdateDeliveryLogInput) =>
  unwrap<Omit<Delivery, "customerName" | "address">>(authApi.patch(`/delivery-logs/${id}`, input));

// Same nested-customer mapping story for extra meals.
type RawExtraMeal = Omit<ExtraMeal, "customerName"> & { customer: { name: string } };

export const getExtraMeals = async (date: string) => {
  const raw = await unwrap<RawExtraMeal[]>(authApi.get("/extra-meals", { params: { date } }));
  return raw.map((meal) => ({ ...meal, customerName: meal.customer.name }));
};
