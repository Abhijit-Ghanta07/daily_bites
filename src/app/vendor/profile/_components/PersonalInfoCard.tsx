"use client";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useVendorProfileForm } from "../_hooks/useVendorProfileForm";

export function PersonalInfoCard() {
  const {
    name,
    setName,
    phone,
    setPhone,
    whatsappSameAsPhone,
    setWhatsappSameAsPhone,
    whatsappNumber,
    setWhatsappNumber,
    isSubmitting,
    isSaved,
    error,
    save,
  } = useVendorProfileForm();

  return (
    <Card>
      <CardHeader>
        <CardTitle>Personal Info</CardTitle>
      </CardHeader>
      <CardContent className="flex flex-col gap-4">
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="vendor-name">Vendor Name</Label>
          <Input
            id="vendor-name"
            value={name}
            onChange={(event) => setName(event.target.value)}
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <Label htmlFor="vendor-phone">Phone Number</Label>
          <Input
            id="vendor-phone"
            type="tel"
            value={phone}
            onChange={(event) => setPhone(event.target.value)}
          />
        </div>

        <div className="flex items-center gap-2">
          <Checkbox
            id="whatsapp-same"
            checked={whatsappSameAsPhone}
            onCheckedChange={(checked) => setWhatsappSameAsPhone(checked)}
          />
          <Label
            htmlFor="whatsapp-same"
            className="body-sm font-normal text-on-surface-variant"
          >
            WhatsApp number is the same as phone number
          </Label>
        </div>

        {!whatsappSameAsPhone && (
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="vendor-whatsapp">WhatsApp Number</Label>
            <Input
              id="vendor-whatsapp"
              type="tel"
              value={whatsappNumber}
              onChange={(event) => setWhatsappNumber(event.target.value)}
            />
          </div>
        )}

        <Button className="h-11 w-full" disabled={isSubmitting} onClick={save}>
          Save
        </Button>

        {isSaved && <p className="body-sm text-success">Profile saved.</p>}
        {error && <p className="body-sm text-destructive">{error}</p>}
      </CardContent>
    </Card>
  );
}
