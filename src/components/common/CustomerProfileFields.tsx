import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

type CustomerProfileFieldsProps = {
  name: string;
  onNameChange: (value: string) => void;
  phone: string;
  onPhoneChange: (value: string) => void;
  address: string;
  onAddressChange: (value: string) => void;
  note: string;
  onNoteChange: (value: string) => void;
};

export function CustomerProfileFields({
  name,
  onNameChange,
  phone,
  onPhoneChange,
  address,
  onAddressChange,
  note,
  onNoteChange,
}: CustomerProfileFieldsProps) {
  return (
    <>
      <div className="flex flex-col gap-1.5">
        <Label htmlFor="customer-name">Name</Label>
        <Input
          id="customer-name"
          placeholder="Customer name"
          value={name}
          onChange={(event) => onNameChange(event.target.value)}
        />
      </div>

      <div className="flex flex-col gap-1.5">
        <Label htmlFor="customer-phone">Phone Number</Label>
        <Input
          id="customer-phone"
          type="tel"
          placeholder="+91 00000 00000"
          value={phone}
          onChange={(event) => onPhoneChange(event.target.value)}
        />
      </div>

      <div className="flex flex-col gap-1.5">
        <Label htmlFor="customer-address">Address</Label>
        <Textarea
          id="customer-address"
          placeholder="Delivery address"
          rows={3}
          value={address}
          onChange={(event) => onAddressChange(event.target.value)}
        />
      </div>

      <div className="flex flex-col gap-1.5">
        <Label htmlFor="customer-note">Note</Label>
        <Textarea
          id="customer-note"
          placeholder="Delivery instructions or preferences"
          rows={2}
          value={note}
          onChange={(event) => onNoteChange(event.target.value)}
        />
      </div>
    </>
  );
}
