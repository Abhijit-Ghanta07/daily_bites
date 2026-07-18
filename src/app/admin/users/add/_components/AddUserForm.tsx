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
import { cn } from "@/lib/utils";
import type { Role } from "@/types/auth";
import { useAddUserForm } from "../_hooks/useAddUserForm";

const ROLE_OPTIONS: { label: string; value: Role }[] = [
  { label: "Vendor", value: "VENDOR" },
  { label: "Staff", value: "STAFF" },
  { label: "Admin", value: "ADMIN" },
];

const SELECT_CLASSES =
  "h-11 w-full rounded-lg border border-input bg-muted px-3.5 py-2.5 text-base outline-none transition-colors focus-visible:border-ring focus-visible:bg-background focus-visible:ring-3 focus-visible:ring-ring/50 disabled:pointer-events-none disabled:opacity-50 md:text-sm dark:bg-input/30";

export function AddUserForm() {
  const {
    name,
    setName,
    email,
    setEmail,
    phone,
    setPhone,
    password,
    setPassword,
    role,
    setRole,
    vendorId,
    setVendorId,
    vendors,
    canSubmit,
    isSubmitting,
    error,
    submit,
  } = useAddUserForm();

  return (
    <>
      <Card>
        <CardHeader>
          <CardTitle>Account Details</CardTitle>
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

          <div className="flex flex-col gap-1.5">
            <Label htmlFor="user-name">Name</Label>
            <Input
              id="user-name"
              placeholder="Full name"
              value={name}
              onChange={(event) => setName(event.target.value)}
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <Label htmlFor="user-email">Email</Label>
            <Input
              id="user-email"
              type="email"
              placeholder="name@example.com"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <Label htmlFor="user-phone">Phone Number</Label>
            <Input
              id="user-phone"
              type="tel"
              placeholder="+91 00000 00000"
              value={phone}
              onChange={(event) => setPhone(event.target.value)}
            />
            <p className="body-sm text-on-surface-variant">
              At least one of email or phone is required — either works as the login.
            </p>
          </div>

          <div className="flex flex-col gap-1.5">
            <Label htmlFor="user-password">Password</Label>
            <Input
              id="user-password"
              type="password"
              placeholder="********"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
            />
          </div>
        </CardContent>
      </Card>

      <div className="flex flex-col gap-2">
        <Button className="h-11 w-full" disabled={!canSubmit} onClick={submit}>
          {isSubmitting ? "Creating…" : "Create Account"}
        </Button>
        {error && <p className="body-sm text-destructive">{error}</p>}
      </div>
    </>
  );
}
