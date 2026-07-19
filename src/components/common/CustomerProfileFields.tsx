import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";
import type { DietPreference } from "@/types/customer";

const DIET_OPTIONS: { label: string; value: DietPreference }[] = [
  { label: "Veg", value: "VEG" },
  { label: "Non-Veg", value: "NON_VEG" },
  { label: "Both", value: "EITHER" },
];

type CustomerProfileFieldsProps = {
  name: string;
  onNameChange: (value: string) => void;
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

export function CustomerProfileFields({
  name,
  onNameChange,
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
}: CustomerProfileFieldsProps) {
  return (
    <>
      <div className="flex flex-col gap-1.5">
        <Label htmlFor="customer-name">Full Name</Label>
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

      <div className="flex flex-col gap-2">
        <div className="flex items-center gap-2">
          <Checkbox
            id="customer-whatsapp-same"
            checked={whatsappSameAsPhone}
            onCheckedChange={(checked) => onWhatsappSameAsPhoneChange(checked === true)}
          />
          <Label
            htmlFor="customer-whatsapp-same"
            className="body-sm font-normal text-on-surface-variant"
          >
            WhatsApp number is the same as phone number
          </Label>
        </div>

        {!whatsappSameAsPhone && (
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="customer-whatsapp">WhatsApp Number</Label>
            <Input
              id="customer-whatsapp"
              type="tel"
              placeholder="+91 00000 00000"
              value={whatsappNumber}
              onChange={(event) => onWhatsappNumberChange(event.target.value)}
            />
          </div>
        )}
      </div>

      <div className="flex flex-col gap-1.5">
        <Label htmlFor="customer-email">Email</Label>
        <Input
          id="customer-email"
          type="email"
          placeholder="customer@example.com"
          value={email}
          onChange={(event) => onEmailChange(event.target.value)}
        />
      </div>

      <div className="flex flex-col gap-1.5">
        <Label htmlFor="customer-address">Delivery Address</Label>
        <Textarea
          id="customer-address"
          placeholder="Delivery address"
          rows={3}
          value={address}
          onChange={(event) => onAddressChange(event.target.value)}
        />
      </div>

      <div className="flex flex-col gap-1.5">
        <Label>Food Preference</Label>
        <div className="flex gap-2">
          {DIET_OPTIONS.map((option) => (
            <button
              key={option.value}
              type="button"
              onClick={() => onDietPreferenceChange(option.value)}
              className={cn(
                "label-sm flex-1 rounded-full border px-3 py-2 transition-colors",
                dietPreference === option.value
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border bg-card text-on-surface-variant"
              )}
            >
              {option.label}
            </button>
          ))}
        </div>
      </div>

      <div className="flex flex-col gap-1.5">
        <Label htmlFor="customer-advance">Advance Amount</Label>
        <div className="relative">
          <span className="body-sm pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-on-surface-variant">
            ₹
          </span>
          <Input
            id="customer-advance"
            type="number"
            min={0}
            placeholder="0"
            value={advanceAmount}
            onChange={(event) => onAdvanceAmountChange(event.target.value)}
            className="pl-7"
          />
        </div>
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
