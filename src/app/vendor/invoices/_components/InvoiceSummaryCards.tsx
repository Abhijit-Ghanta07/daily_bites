import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

function formatCurrency(amount: number) {
  return `₹${amount.toLocaleString("en-IN")}`;
}

type InvoiceSummaryCardsProps = {
  unpaid: number;
  collected: number;
};

export function InvoiceSummaryCards({
  unpaid,
  collected,
}: InvoiceSummaryCardsProps) {
  return (
    <div className="grid grid-cols-2 gap-3">
      <Card className="border-error-container bg-error-container/15">
        <CardHeader>
          <CardTitle className="label-md text-on-error-container">
            Unpaid
          </CardTitle>
        </CardHeader>
        <CardContent>
          <span className="headline-sm text-on-surface">
            {formatCurrency(unpaid)}
          </span>
        </CardContent>
      </Card>

      <Card className="border-secondary-container bg-secondary-container/25">
        <CardHeader>
          <CardTitle className="label-md text-on-secondary-container">
            Collected
          </CardTitle>
        </CardHeader>
        <CardContent>
          <span className="headline-sm text-on-surface">
            {formatCurrency(collected)}
          </span>
        </CardContent>
      </Card>
    </div>
  );
}
