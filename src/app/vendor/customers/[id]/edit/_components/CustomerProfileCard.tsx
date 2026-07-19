import { CustomerAvatar } from "@/components/common/CustomerAvatar";
import { CustomerProfileFields } from "@/components/common/CustomerProfileFields";
import {
  Card,
  CardAction,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import type { CustomerStatus, DietPreference } from "@/types/customer";
import { CustomerStatusSelect } from "./CustomerStatusSelect";

type CustomerProfileCardProps = {
  name: string;
  onNameChange: (value: string) => void;
  status: CustomerStatus;
  onStatusChange: (value: CustomerStatus) => void;
  phone: string;
  onPhoneChange: (value: string) => void;
  whatsappSameAsPhone: boolean;
  onWhatsappSameAsPhoneChange: (value: boolean) => void;
  whatsappNumber: string;
  onWhatsappNumberChange: (value: string) => void;
  email: string;
  onEmailChange: (value: string) => void;
  address: string;
  onAddressChange: (value: string) => void;
  dietPreference: DietPreference;
  onDietPreferenceChange: (value: DietPreference) => void;
  advanceAmount: string;
  onAdvanceAmountChange: (value: string) => void;
  note: string;
  onNoteChange: (value: string) => void;
};

export function CustomerProfileCard({
  name,
  onNameChange,
  status,
  onStatusChange,
  phone,
  onPhoneChange,
  whatsappSameAsPhone,
  onWhatsappSameAsPhoneChange,
  whatsappNumber,
  onWhatsappNumberChange,
  email,
  onEmailChange,
  address,
  onAddressChange,
  dietPreference,
  onDietPreferenceChange,
  advanceAmount,
  onAdvanceAmountChange,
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
        <div className="flex justify-center">
          <CustomerAvatar name={name || "?"} size="lg" />
        </div>
        <CustomerProfileFields
          name={name}
          onNameChange={onNameChange}
          phone={phone}
          onPhoneChange={onPhoneChange}
          whatsappSameAsPhone={whatsappSameAsPhone}
          onWhatsappSameAsPhoneChange={onWhatsappSameAsPhoneChange}
          whatsappNumber={whatsappNumber}
          onWhatsappNumberChange={onWhatsappNumberChange}
          email={email}
          onEmailChange={onEmailChange}
          address={address}
          onAddressChange={onAddressChange}
          dietPreference={dietPreference}
          onDietPreferenceChange={onDietPreferenceChange}
          advanceAmount={advanceAmount}
          onAdvanceAmountChange={onAdvanceAmountChange}
          note={note}
          onNoteChange={onNoteChange}
        />
      </CardContent>
    </Card>
  );
}
