import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

type DeliveryDateFieldProps = {
  value: string;
  onChange: (value: string) => void;
};

export function DeliveryDateField({ value, onChange }: DeliveryDateFieldProps) {
  return (
    <div className="flex flex-col gap-1.5">
      <Label htmlFor="delivery-date">Delivery Date</Label>
      <Input
        id="delivery-date"
        type="date"
        value={value}
        onChange={(event) => onChange(event.target.value)}
      />
    </div>
  );
}
