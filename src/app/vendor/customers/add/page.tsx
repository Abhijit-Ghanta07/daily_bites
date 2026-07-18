import { AddCustomerForm } from "./_components/AddCustomerForm";

export default function AddCustomerPage() {
  return (
    <div className="flex flex-col gap-5 p-4">
      <h1 className="headline-lg-mobile text-on-surface">Add Customer</h1>

      <AddCustomerForm />
    </div>
  );
}
