import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { LineChart, type LineChartPoint } from "@/components/common/LineChart";

type CustomerGrowthCardProps = {
  points: LineChartPoint[];
};

export function CustomerGrowthCard({ points }: CustomerGrowthCardProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Customer Growth</CardTitle>
      </CardHeader>
      <CardContent>
        <LineChart data={points} color="chart-2" valueFormatter={(value) => String(value)} />
      </CardContent>
    </Card>
  );
}
