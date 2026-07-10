import { AddCustomerForm } from "./_components/AddCustomerForm";

export default function AddCustomerPage() {
  return (
    <div className="flex flex-col gap-5 p-4">
      <div>
        <h1 className="headline-lg-mobile text-on-surface">Add Customer</h1>
        <p className="body-md text-on-surface-variant">
          Create a new customer and set up their meal plan
        </p>
      </div>

      <AddCustomerForm />
    </div>
  );
}
