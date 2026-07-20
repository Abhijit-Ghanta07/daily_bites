import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { LineChart, type LineChartPoint } from "@/components/common/LineChart";

function formatCurrency(amount: number) {
  return `₹${amount.toLocaleString("en-IN")}`;
}

type RevenueTrendCardProps = {
  points: LineChartPoint[];
};

export function RevenueTrendCard({ points }: RevenueTrendCardProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Monthly Revenue</CardTitle>
      </CardHeader>
      <CardContent>
        <LineChart data={points} color="chart-1" valueFormatter={formatCurrency} />
      </CardContent>
    </Card>
  );
}
