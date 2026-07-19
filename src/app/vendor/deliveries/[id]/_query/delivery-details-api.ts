import { authApi, unwrap } from "@/services/interceptor";
import type { Delivery, DeliveryStatus } from "@/types/delivery";
import type { ExtraMeal } from "@/types/extra-meal";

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

export const getDeliveryLogDetail = async (id: number) => {
  const raw = await unwrap<RawDeliveryLog>(authApi.get(`/delivery-logs/${id}`));
  return toDelivery(raw);
};

export type UpdateDeliveryNoteInput = {
  status: DeliveryStatus;
  notes?: string;
  rejectionNote?: string;
};

export const updateDeliveryNote = (id: number, input: UpdateDeliveryNoteInput) =>
  unwrap<Omit<Delivery, DeliveryCustomerFields>>(authApi.patch(`/delivery-logs/${id}`, input));

// Same nested-customer mapping story as the deliveries list's extra-meals
// fetcher — duplicated here (route-local) rather than shared, per this
// codebase's colocation convention. The backend only supports fetching by
// date, so the customer match is filtered client-side.
type ExtraMealCustomerFields = "customerName" | "customerPhone" | "customerEmail" | "customerAddress";
type RawExtraMeal = Omit<ExtraMeal, ExtraMealCustomerFields> & {
  customer: { name: string; phone: string | null; email: string | null; address: string | null };
};

export const getExtraMealsForCustomerOnDate = async (customerId: number, date: string) => {
  const raw = await unwrap<RawExtraMeal[]>(authApi.get("/extra-meals", { params: { date } }));
  return raw
    .filter((meal) => meal.customerId === customerId)
    .map((meal) => ({
      ...meal,
      customerName: meal.customer.name,
      customerPhone: meal.customer.phone,
      customerEmail: meal.customer.email,
      customerAddress: meal.customer.address,
    }));
};
