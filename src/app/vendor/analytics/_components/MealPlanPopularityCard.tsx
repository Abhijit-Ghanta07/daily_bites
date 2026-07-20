import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BarChart } from "@/components/common/BarChart";
import { formatMealType, type MealType } from "@/types/delivery";

// Breakfast → Lunch → Dinner is a real time-of-day sequence, so this is an
// ordinal encoding (one hue, monotone lightness steps) rather than
// independent categorical identities.
const ORDINAL_SHADES = ["bg-chart-1", "bg-chart-1/70", "bg-chart-1/45"];

type MealPlanPopularityCardProps = {
  counts: { type: MealType; count: number }[];
};

export function MealPlanPopularityCard({ counts }: MealPlanPopularityCardProps) {
  const items = counts.map((item, index) => ({
    key: item.type,
    label: formatMealType(item.type),
    value: item.count,
    colorClassName: ORDINAL_SHADES[index] ?? ORDINAL_SHADES[0],
  }));

  return (
    <Card>
      <CardHeader>
        <CardTitle>Meals Delivered by Type</CardTitle>
      </CardHeader>
      <CardContent>
        <BarChart items={items} />
      </CardContent>
    </Card>
  );
}
