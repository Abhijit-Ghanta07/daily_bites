import { notFound } from "next/navigation";

import { CUSTOMERS } from "@/lib/mock-data/customers";
import { EditCustomerForm } from "./_components/EditCustomerForm";

type EditCustomerPageProps = {
  params: Promise<{ id: string }>;
};

export default async function EditCustomerPage({
  params,
}: EditCustomerPageProps) {
  const { id } = await params;
  const customer = CUSTOMERS.find((item) => item.id === id);

  if (!customer) {
    notFound();
  }

  return (
    <div className="flex flex-col gap-5 p-4">
      <div>
        <h1 className="headline-lg-mobile text-on-surface">Edit Customer</h1>
        <p className="body-md text-on-surface-variant">
          Update profile details and meal plan for this customer
        </p>
      </div>

      <EditCustomerForm customer={customer} />
    </div>
  );
}
