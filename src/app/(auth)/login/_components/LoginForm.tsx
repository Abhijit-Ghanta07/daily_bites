"use client";

import { Controller } from "react-hook-form";
import { Eye, EyeOff, Lock, Mail } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useLoginForm } from "../_hooks/useLoginForm";

export function LoginForm() {
  const {
    register,
    control,
    onSubmit,
    showPassword,
    toggleShowPassword,
    loginError,
    formState: { errors, isSubmitting },
  } = useLoginForm();

  return (
    <Card className="mt-8 [--card-spacing:--spacing(6)]">
      <CardContent>
        <form onSubmit={onSubmit} className="flex flex-col gap-5" noValidate>
          {loginError && (
            <p className="body-sm rounded-md bg-error-container px-3 py-2 text-on-error-container">
              {loginError}
            </p>
          )}

          <div className="flex flex-col gap-1.5">
            <Label htmlFor="email">Email</Label>
            <div className="relative">
              <Mail className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                id="email"
                type="email"
                placeholder="you@example.com"
                autoComplete="email"
                className="pl-10"
                aria-invalid={!!errors.email}
                {...register("email")}
              />
            </div>
            {errors.email && (
              <p className="body-sm text-destructive">{errors.email.message}</p>
            )}
          </div>

          <div className="flex flex-col gap-1.5">
            <Label htmlFor="password">Password</Label>
            <div className="relative">
              <Lock className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                id="password"
                type={showPassword ? "text" : "password"}
                placeholder="********"
                autoComplete="current-password"
                className="pl-10 pr-10"
                aria-invalid={!!errors.password}
                {...register("password")}
              />
              <button
                type="button"
                tabIndex={-1}
                onMouseDown={(event) => event.preventDefault()}
                onClick={toggleShowPassword}
                aria-label={showPassword ? "Hide password" : "Show password"}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
              >
                {showPassword ? (
                  <EyeOff className="size-4" />
                ) : (
                  <Eye className="size-4" />
                )}
              </button>
            </div>
            {errors.password && (
              <p className="body-sm text-destructive">
                {errors.password.message}
              </p>
            )}
          </div>

          <div className="flex justify-end">
            <button type="button" className="label-md text-primary">
              Forgot password?
            </button>
          </div>

          <div className="flex items-center gap-2">
            <Controller
              control={control}
              name="keepSignedIn"
              render={({ field }) => (
                <Checkbox
                  id="keep-signed-in"
                  checked={field.value}
                  onCheckedChange={field.onChange}
                />
              )}
            />
            <Label
              htmlFor="keep-signed-in"
              className="body-sm font-normal text-on-surface-variant"
            >
              Keep me signed in for 30 days
            </Label>
          </div>

          <Button type="submit" className="h-11 w-full" disabled={isSubmitting}>
            Sign in
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
