import { authApi, unwrap } from "@/services/interceptor";
import type { DeliveryStatus, MealType } from "@/types/delivery";
import type { InvoiceStatus } from "@/types/invoice";

export type AnalyticsOverview = {
  mealBreakdown: Partial<Record<MealType, number>>;
  revenueSplit: { subscription: number; extras: number };
  customers: { active: number; paused: number };
  monthlyRevenueTrend: { month: string; total: number }[];
  deliveryStatusBreakdown: Partial<Record<DeliveryStatus, number>>;
  invoiceStatusBreakdown: Partial<Record<InvoiceStatus, { count: number; amount: number }>>;
  customerGrowthTrend: { month: string; newCustomers: number }[];
  subscriptionPricingMix: { perMeal: number; monthly: number };
  topCustomers: { customerId: number; customerName: string; total: number }[];
};

export const getOverview = () => unwrap<AnalyticsOverview>(authApi.get("/analytics/overview"));
