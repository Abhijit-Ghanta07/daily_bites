import { CustomerAvatarPicker } from "@/components/common/CustomerAvatarPicker";
import { CustomerProfileFields } from "@/components/common/CustomerProfileFields";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

type CustomerInfoCardProps = {
  avatarUrl: string | null;
  onAvatarChange: (value: string | null) => void;
  name: string;
  onNameChange: (value: string) => void;
  phone: string;
  onPhoneChange: (value: string) => void;
  address: string;
  onAddressChange: (value: string) => void;
  note: string;
  onNoteChange: (value: string) => void;
};

export function CustomerInfoCard({
  avatarUrl,
  onAvatarChange,
  name,
  onNameChange,
  phone,
  onPhoneChange,
  address,
  onAddressChange,
  note,
  onNoteChange,
}: CustomerInfoCardProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Customer Info</CardTitle>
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
