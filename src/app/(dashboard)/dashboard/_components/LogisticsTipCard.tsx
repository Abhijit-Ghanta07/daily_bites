import { Lightbulb } from "lucide-react";

import { Card, CardContent } from "@/components/ui/card";

export function LogisticsTipCard() {
  return (
    <Card className="border-tertiary-container bg-tertiary-container/15">
      <CardContent className="flex items-start gap-3">
        <Lightbulb className="size-5 shrink-0 text-tertiary" />
        <p className="body-sm text-on-tertiary-container">
          Tip: Group deliveries by route to save time during peak lunch
          hours.
        </p>
      </CardContent>
    </Card>
  );
}
