import { authApi, unwrap } from "@/services/interceptor";
import type { Delivery } from "@/types/delivery";

// The backend nests the customer relation; map to the flat Delivery shape.
type RawDeliveryLog = Omit<Delivery, "customerName" | "address"> & {
  customer: { name: string; address: string | null };
};

export const getDeliveryHistory = async (from: string, to: string) => {
  const raw = await unwrap<RawDeliveryLog[]>(
    authApi.get("/delivery-logs/history", { params: { from, to } })
  );
  return raw.map((log) => ({
    ...log,
    customerName: log.customer.name,
    address: log.customer.address,
  }));
};
