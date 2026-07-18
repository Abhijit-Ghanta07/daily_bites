import { authApi, unwrap } from "@/services/interceptor";
import type { Delivery } from "@/types/delivery";

// The backend nests the customer relation; map to the flat Delivery shape.
type RawDeliveryLog = Omit<Delivery, "customerName" | "customerPhone" | "customerEmail" | "address"> & {
  customer: { name: string; phone: string | null; email: string | null; address: string | null };
};

export const getDeliveryHistory = async (from: string, to: string, search?: string) => {
  const raw = await unwrap<RawDeliveryLog[]>(
    authApi.get("/delivery-logs/history", { params: { from, to, search } })
  );
  return raw.map((log) => ({
    ...log,
    customerName: log.customer.name,
    customerPhone: log.customer.phone,
    customerEmail: log.customer.email,
    address: log.customer.address,
  }));
};
