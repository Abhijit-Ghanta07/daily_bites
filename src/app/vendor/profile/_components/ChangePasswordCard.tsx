"use client";

import {
  Accordion,
  AccordionItem,
  AccordionPanel,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useChangePasswordForm } from "../_hooks/useChangePasswordForm";

export function ChangePasswordCard() {
  const {
    register,
    onSubmit,
    formState: { errors, isSubmitting },
    isSuccess,
    submitError,
  } = useChangePasswordForm();

  return (
    <Card>
      <CardContent>
        <Accordion>
          <AccordionItem value="change-password">
            <AccordionTrigger className="label-md text-on-surface">
              Change Password
            </AccordionTrigger>
            <AccordionPanel>
              <form onSubmit={onSubmit} className="flex flex-col gap-4" noValidate>
                <div className="flex flex-col gap-1.5">
                  <Label htmlFor="current-password">Current Password</Label>
                  <Input
                    id="current-password"
                    type="password"
                    aria-invalid={!!errors.currentPassword}
                    {...register("currentPassword")}
                  />
                  {errors.currentPassword && (
                    <p className="body-sm text-destructive">
                      {errors.currentPassword.message}
                    </p>
                  )}
                </div>

                <div className="flex flex-col gap-1.5">
                  <Label htmlFor="new-password">New Password</Label>
                  <Input
                    id="new-password"
                    type="password"
                    aria-invalid={!!errors.newPassword}
                    {...register("newPassword")}
                  />
                  {errors.newPassword && (
                    <p className="body-sm text-destructive">
                      {errors.newPassword.message}
                    </p>
                  )}
                </div>

                <div className="flex flex-col gap-1.5">
                  <Label htmlFor="confirm-password">Confirm New Password</Label>
                  <Input
                    id="confirm-password"
                    type="password"
                    aria-invalid={!!errors.confirmPassword}
                    {...register("confirmPassword")}
                  />
                  {errors.confirmPassword && (
                    <p className="body-sm text-destructive">
                      {errors.confirmPassword.message}
                    </p>
                  )}
                </div>

                <Button type="submit" className="h-11 w-full" loading={isSubmitting}>
                  Update Password
                </Button>

                {isSuccess && (
                  <p className="body-sm text-success">Password updated.</p>
                )}
                {submitError && (
                  <p className="body-sm text-destructive">{submitError}</p>
                )}
              </form>
            </AccordionPanel>
          </AccordionItem>
        </Accordion>
      </CardContent>
    </Card>
  );
}
