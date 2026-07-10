import { notFound } from "next/navigation";

import { CUSTOMERS } from "@/lib/mock-data/customers";
import { AddExtraDeliveryForm } from "./_components/AddExtraDeliveryForm";

type AddExtraDeliveryPageProps = {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ mealType?: string }>;
};

export default async function AddExtraDeliveryPage({
  params,
  searchParams,
}: AddExtraDeliveryPageProps) {
  const { id } = await params;
  const { mealType } = await searchParams;
  const customer = CUSTOMERS.find((item) => item.id === id);

  if (!customer) {
    notFound();
  }

  return (
    <div className="flex flex-col gap-5 p-4">
      <AddExtraDeliveryForm
        customerId={customer.id}
        customerName={customer.name}
        initialMealType={mealType}
      />
    </div>
  );
}
