import { authApi, unwrap } from "@/services/interceptor";
import type { MealType } from "@/types/delivery";

export type AnalyticsOverview = {
  mealBreakdown: Partial<Record<MealType, number>>;
  revenueSplit: { subscription: number; extras: number };
  customers: { active: number; paused: number };
  monthlyRevenueTrend: { month: string; total: number }[];
};

export const getOverview = () => unwrap<AnalyticsOverview>(authApi.get("/analytics/overview"));
