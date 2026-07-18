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
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";
import type { Role } from "@/types/auth";
import type { AdminUser } from "../../../_query/users-api";
import { useEditUserForm } from "../_hooks/useEditUserForm";

const ROLE_OPTIONS: { label: string; value: Role }[] = [
  { label: "Vendor", value: "VENDOR" },
  { label: "Staff", value: "STAFF" },
  { label: "Admin", value: "ADMIN" },
];

const SELECT_CLASSES =
  "h-11 w-full rounded-lg border border-input bg-muted px-3.5 py-2.5 text-base outline-none transition-colors focus-visible:border-ring focus-visible:bg-background focus-visible:ring-3 focus-visible:ring-ring/50 disabled:pointer-events-none disabled:opacity-50 md:text-sm dark:bg-input/30";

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
    <div className="flex flex-col gap-5">
      <Card>
        <CardHeader>
          <CardTitle>Account</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col gap-4">
          <div className="flex flex-col gap-1.5">
            <Label>Role</Label>
            <div className="flex gap-2">
              {ROLE_OPTIONS.map((option) => (
                <button
                  key={option.value}
                  type="button"
                  onClick={() => setRole(option.value)}
                  className={cn(
                    "label-sm flex-1 rounded-full border px-3 py-2 transition-colors",
                    role === option.value
                      ? "border-primary bg-primary text-primary-foreground"
                      : "border-border bg-card text-on-surface-variant"
                  )}
                >
                  {option.label}
                </button>
              ))}
            </div>
          </div>

          {role === "STAFF" && (
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="user-vendor">Works under vendor</Label>
              <select
                id="user-vendor"
                value={vendorId}
                onChange={(event) =>
                  setVendorId(event.target.value ? Number(event.target.value) : "")
                }
                className={SELECT_CLASSES}
              >
                <option value="">Select a vendor</option>
                {vendors.map((vendor) => (
                  <option key={vendor.id} value={vendor.id}>
                    {vendor.name}
                  </option>
                ))}
              </select>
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
              rows={2}
              value={address}
              onChange={(event) => setAddress(event.target.value)}
            />
          </div>

          <div className="flex flex-col gap-1.5">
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

      {error && <p className="body-sm text-destructive">{error}</p>}

      <Button className="h-11 w-full" disabled={!canSubmit} onClick={saveChanges}>
        {isSubmitting ? "Saving…" : "Save Changes"}
      </Button>

      <Button
        variant="destructive"
        className="h-11 w-full"
        disabled={isDeleting}
        onClick={deleteAccount}
      >
        {isDeleting ? "Deleting…" : "Delete Account"}
      </Button>
    </div>
  );
}
