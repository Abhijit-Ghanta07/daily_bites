import { Suspense } from "react";

import { AddExtraMealHeader } from "./_components/AddExtraMealHeader";
import { ExtraMealForm } from "./_components/ExtraMealForm";

export default function AddExtraMealPage() {
  return (
    <div className="flex flex-col gap-5 p-4">
      <AddExtraMealHeader />
      <Suspense>
        <ExtraMealForm />
      </Suspense>
    </div>
  );
}
