"use client";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import type { Role } from "@/types/auth";
import type { AdminUser } from "../../../_query/users-api";
import { useEditUserForm } from "../_hooks/useEditUserForm";

const ROLE_OPTIONS: { label: string; value: Role }[] = [
  { label: "Vendor", value: "VENDOR" },
  { label: "Staff", value: "STAFF" },
  { label: "Admin", value: "ADMIN" },
];

type EditUserFormProps = {
  user: AdminUser;
};

export function EditUserForm({ user }: EditUserFormProps) {
  const {
    name,
    setName,
    email,
    setEmail,
    phone,
    setPhone,
    whatsappNumber,
    setWhatsappNumber,
    address,
    setAddress,
    role,
    setRole,
    vendorId,
    setVendorId,
    isActive,
    setIsActive,
    newPassword,
    setNewPassword,
    vendors,
    canSubmit,
    isSubmitting,
    isDeleting,
    error,
    saveChanges,
    deleteAccount,
  } = useEditUserForm(user);

  return (
    <div className="flex flex-col gap-6">
      <div className="grid gap-6 lg:grid-cols-[320px_1fr] lg:items-start">
        <Card>
          <CardHeader>
            <CardTitle>Account</CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col gap-4">
            <div className="flex flex-col gap-1.5">
              <Label>Role</Label>
              <Tabs value={role} onValueChange={(value) => setRole(value as Role)}>
                <TabsList className="w-full">
                  {ROLE_OPTIONS.map((option) => (
                    <TabsTrigger
                      key={option.value}
                      value={option.value}
                      className="flex-1"
                    >
                      {option.label}
                    </TabsTrigger>
                  ))}
                </TabsList>
              </Tabs>
            </div>

            {role === "STAFF" && (
              <div className="flex flex-col gap-1.5">
                <Label htmlFor="user-vendor">Works under vendor</Label>
                <Select
                  value={vendorId === "" ? null : vendorId}
                  onValueChange={(value) => setVendorId(value ?? "")}
                >
                  <SelectTrigger id="user-vendor">
                    <SelectValue placeholder="Select a vendor" />
                  </SelectTrigger>
                  <SelectContent>
                    {vendors.map((vendor) => (
                      <SelectItem key={vendor.id} value={vendor.id}>
                        {vendor.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            )}

            <div className="flex items-center justify-between gap-3">
              <div>
                <Label htmlFor="user-active">Active</Label>
                <p className="body-sm text-on-surface-variant">
                  Disabled accounts can&apos;t log in.
                </p>
              </div>
              <Switch id="user-active" checked={isActive} onCheckedChange={setIsActive} />
            </div>

            <Separator />

            <div className="flex flex-col gap-2">
              <p className="label-md text-foreground">Danger zone</p>
              <p className="body-sm text-on-surface-variant">
                Permanently remove this account. This cannot be undone.
              </p>
              <Button
                variant="destructive"
                loading={isDeleting}
                onClick={deleteAccount}
                className="self-start"
              >
                Delete Account
              </Button>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Profile</CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col gap-4">
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="user-name">Name</Label>
              <Input
                id="user-name"
                value={name}
                onChange={(event) => setName(event.target.value)}
              />
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="flex flex-col gap-1.5">
                <Label htmlFor="user-email">Email</Label>
                <Input
                  id="user-email"
                  type="email"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <Label htmlFor="user-phone">Phone Number</Label>
                <Input
                  id="user-phone"
                  type="tel"
                  value={phone}
                  onChange={(event) => setPhone(event.target.value)}
                />
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="flex flex-col gap-1.5">
                <Label htmlFor="user-whatsapp">WhatsApp Number</Label>
                <Input
                  id="user-whatsapp"
                  type="tel"
                  value={whatsappNumber}
                  onChange={(event) => setWhatsappNumber(event.target.value)}
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <Label htmlFor="user-address">Address</Label>
                <Textarea
                  id="user-address"
                  rows={1}
                  value={address}
                  onChange={(event) => setAddress(event.target.value)}
                />
              </div>
            </div>

            <div className="flex flex-col gap-1.5 sm:w-1/2 sm:pr-2">
              <Label htmlFor="user-password">New Password</Label>
              <Input
                id="user-password"
                type="password"
                placeholder="Leave blank to keep the current password"
                value={newPassword}
                onChange={(event) => setNewPassword(event.target.value)}
              />
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="flex items-center justify-end gap-3">
        {error && <p className="body-sm text-destructive">{error}</p>}
        <Button disabled={!canSubmit} loading={isSubmitting} onClick={saveChanges}>
          Save Changes
        </Button>
      </div>
    </div>
  );
}
