"use client";

import { Badge } from "@/components/ui/badge";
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

const PLAN_LABELS: Record<string, string> = {
  FREE: "Free",
};

export function PersonalInfoCard() {
  const {
    name,
    setName,
    ownerName,
    setOwnerName,
    address,
    setAddress,
    phone,
    setPhone,
    whatsappSameAsPhone,
    setWhatsappSameAsPhone,
    whatsappNumber,
    setWhatsappNumber,
    email,
    plan,
    isSubmitting,
    isSaved,
    error,
    save,
  } = useVendorProfileForm();

  return (
    <Card>
      <CardHeader>
        <CardTitle>Business Info</CardTitle>
      </CardHeader>
      <CardContent className="flex flex-col gap-4">
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="vendor-name">Business Name</Label>
          <Input
            id="vendor-name"
            value={name}
            onChange={(event) => setName(event.target.value)}
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <Label htmlFor="vendor-owner-name">Owner Name</Label>
          <Input
            id="vendor-owner-name"
            value={ownerName}
            onChange={(event) => setOwnerName(event.target.value)}
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <Label htmlFor="vendor-address">Address</Label>
          <Input
            id="vendor-address"
            value={address}
            onChange={(event) => setAddress(event.target.value)}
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
            onCheckedChange={(checked) => setWhatsappSameAsPhone(checked === true)}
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

        <div className="grid grid-cols-2 gap-3 border-t border-border pt-4">
          <div className="flex flex-col gap-1.5">
            <Label>Email</Label>
            <p className="body-sm py-2 text-on-surface-variant">
              {email ?? "Not set"}
            </p>
          </div>
          <div className="flex flex-col gap-1.5">
            <Label>Current Plan</Label>
            <div className="py-1.5">
              <Badge variant="secondary">{PLAN_LABELS[plan] ?? plan}</Badge>
            </div>
          </div>
        </div>

        <Button className="h-11 w-full" loading={isSubmitting} onClick={save}>
          Save
        </Button>

        {isSaved && <p className="body-sm text-success">Profile saved.</p>}
        {error && <p className="body-sm text-destructive">{error}</p>}
      </CardContent>
    </Card>
  );
}
