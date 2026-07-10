import { DashboardGreeting } from "./_components/DashboardGreeting";
import { LogisticsTipCard } from "./_components/LogisticsTipCard";
import { MealSummaryCard } from "./_components/MealSummaryCard";
import { PendingInvoicesCard } from "./_components/PendingInvoicesCard";
import { QuickActions } from "./_components/QuickActions";
import { UpcomingDeliveriesCard } from "./_components/UpcomingDeliveriesCard";

export default function DashboardPage() {
  return (
    <div className="flex flex-col gap-5 p-4">
      <DashboardGreeting />
      <MealSummaryCard />
      <PendingInvoicesCard />
      <QuickActions />
      <LogisticsTipCard />
      <UpcomingDeliveriesCard />
    </div>
  );
}
