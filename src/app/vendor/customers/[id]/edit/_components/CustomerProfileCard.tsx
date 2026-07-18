import { CustomerAvatarPicker } from "@/components/common/CustomerAvatarPicker";
import { CustomerProfileFields } from "@/components/common/CustomerProfileFields";
import {
  Card,
  CardAction,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import type { CustomerStatus } from "@/types/customer";
import { CustomerStatusSelect } from "./CustomerStatusSelect";

type CustomerProfileCardProps = {
  avatarUrl: string | null;
  onAvatarChange: (value: string | null) => void;
  name: string;
  onNameChange: (value: string) => void;
  status: CustomerStatus;
  onStatusChange: (value: CustomerStatus) => void;
  phone: string;
  onPhoneChange: (value: string) => void;
  address: string;
  onAddressChange: (value: string) => void;
  note: string;
  onNoteChange: (value: string) => void;
};

export function CustomerProfileCard({
  avatarUrl,
  onAvatarChange,
  name,
  onNameChange,
  status,
  onStatusChange,
  phone,
  onPhoneChange,
  address,
  onAddressChange,
  note,
  onNoteChange,
}: CustomerProfileCardProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Profile</CardTitle>
        <CardAction>
          <CustomerStatusSelect value={status} onChange={onStatusChange} />
        </CardAction>
      </CardHeader>
      <CardContent className="flex flex-col gap-4">
        <CustomerAvatarPicker value={avatarUrl} onChange={onAvatarChange} />
        <CustomerProfileFields
          name={name}
          onNameChange={onNameChange}
          phone={phone}
          onPhoneChange={onPhoneChange}
          address={address}
          onAddressChange={onAddressChange}
          note={note}
          onNoteChange={onNoteChange}
        />
      </CardContent>
    </Card>
  );
}
