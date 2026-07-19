import { authApi, unwrap } from "@/services/interceptor";
import type { Customer } from "@/types/customer";
import type { Delivery, DeliveryStatus, MealType } from "@/types/delivery";
import type { ExtraMeal } from "@/types/extra-meal";
import type { MealPlan } from "@/types/meal-plan";

export type UpdateDeliveryLogInput = {
  status: DeliveryStatus;
  notes?: string;
  rejectionNote?: string;
};

// The backend nests the customer relation rather than denormalizing
// name/address, so responses are mapped into the frontend's flat Delivery
// shape here. NOTE: the dashboard route declares the same fetcher with the
// same query key — the two share one cache entry, so this returned shape
// must stay identical between them.
type DeliveryCustomerFields = "customerName" | "customerPhone" | "customerEmail" | "address";
type RawDeliveryLog = Omit<Delivery, DeliveryCustomerFields> & {
  customer: { name: string; phone: string | null; email: string | null; address: string | null };
};

const toDelivery = (raw: RawDeliveryLog): Delivery => ({
  ...raw,
  customerName: raw.customer.name,
  customerPhone: raw.customer.phone,
  customerEmail: raw.customer.email,
  address: raw.customer.address,
});

export type DailyChecklist = Record<MealType, Delivery[]>;

export type GetChecklistFilters = {
  search?: string;
  sortBy?: string;
};

export const getChecklistForDate = async (date: string, filters: GetChecklistFilters = {}) => {
  const raw = await unwrap<Record<MealType, RawDeliveryLog[]>>(
    authApi.get("/delivery-logs", { params: { date, ...filters } })
  );
  return Object.fromEntries(
    (Object.entries(raw) as [MealType, RawDeliveryLog[]][]).map(([mealType, logs]) => [
      mealType,
      logs.map(toDelivery),
    ])
  ) as DailyChecklist;
};

// The backend's PATCH response doesn't include the customer relation, so this
// omits the customer-derived fields rather than lying about them.
export const updateDeliveryLog = (id: number, input: UpdateDeliveryLogInput) =>
  unwrap<Omit<Delivery, DeliveryCustomerFields>>(authApi.patch(`/delivery-logs/${id}`, input));

// Same nested-customer mapping story for extra meals.
type ExtraMealCustomerFields = "customerName" | "customerPhone" | "customerEmail" | "customerAddress";
type RawExtraMeal = Omit<ExtraMeal, ExtraMealCustomerFields> & {
  customer: { name: string; phone: string | null; email: string | null; address: string | null };
};

export const getExtraMeals = async (date: string) => {
  const raw = await unwrap<RawExtraMeal[]>(authApi.get("/extra-meals", { params: { date } }));
  return raw.map((meal) => ({
    ...meal,
    customerName: meal.customer.name,
    customerPhone: meal.customer.phone,
    customerEmail: meal.customer.email,
    customerAddress: meal.customer.address,
  }));
};

export type AddExtraMealInput = {
  customerId: number;
  mealType: MealType;
  date: string;
  price: number;
};

export const createExtraMeal = async (input: AddExtraMealInput): Promise<ExtraMeal> => {
  const raw = await unwrap<RawExtraMeal>(authApi.post("/extra-meals", input));
  return {
    ...raw,
    customerName: raw.customer.name,
    customerPhone: raw.customer.phone,
    customerEmail: raw.customer.email,
    customerAddress: raw.customer.address,
  };
};

// Feeds the inline "Add Extra Meal" dialog's customer picker + per-meal-type
// price suggestion — same shape as the standalone add-extra-meal page.
export const getCustomers = () => unwrap<Customer[]>(authApi.get("/customers"));
export const getMealPlans = () => unwrap<MealPlan[]>(authApi.get("/meal-plans"));
