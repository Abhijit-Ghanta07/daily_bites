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
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import type { Role } from "@/types/auth";
import { useAddUserForm } from "../_hooks/useAddUserForm";

const ROLE_OPTIONS: { label: string; value: Role }[] = [
  { label: "Vendor", value: "VENDOR" },
  { label: "Staff", value: "STAFF" },
  { label: "Admin", value: "ADMIN" },
];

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
    <div className="flex flex-col gap-6">
      <div className="grid gap-6 lg:grid-cols-[320px_1fr] lg:items-start">
        <Card>
          <CardHeader>
            <CardTitle>Account Type</CardTitle>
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
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Profile Details</CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col gap-4">
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="user-name">Name</Label>
              <Input
                id="user-name"
                placeholder="Full name"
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
              </div>
            </div>
            <p className="body-sm -mt-2 text-on-surface-variant">
              At least one of email or phone is required — either works as the login.
            </p>

            <div className="flex flex-col gap-1.5 sm:w-1/2 sm:pr-2">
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
      </div>

      <div className="flex items-center justify-end gap-3">
        {error && <p className="body-sm text-destructive">{error}</p>}
        <Button loading={isSubmitting} disabled={!canSubmit} onClick={submit}>
          Create Account
        </Button>
      </div>
    </div>
  );
}
