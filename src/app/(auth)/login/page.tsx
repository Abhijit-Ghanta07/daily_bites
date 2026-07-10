"use client";

import { useState, type FormEvent } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { Eye, EyeOff, Lock, Mail } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { Separator } from "@/components/ui/separator";
import { ROUTES } from "@/lib/routes";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [keepSignedIn, setKeepSignedIn] = useState(true);
  const [showPassword, setShowPassword] = useState(false);

  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    router.push(ROUTES.DASHBOARD);
  }

  return (
    <div className="flex min-h-full flex-1 flex-col items-center justify-center bg-background px-4 py-12">
      <div className="w-full max-w-sm">
        <div className="flex flex-col items-center gap-2 text-center">
          <Image
            src="/logos/logo.png"
            alt="Daily Bites"
            width={96}
            height={96}
            priority
          />
          <h1 className="headline-lg-mobile text-on-surface">Welcome back</h1>
          <p className="body-md text-on-surface-variant">
            Sign in to manage your deliveries
          </p>
        </div>

        <Card className="mt-8 [--card-spacing:--spacing(6)]">
          <CardContent>
            <form onSubmit={handleSubmit} className="flex flex-col gap-5">
              <div className="flex flex-col gap-1.5">
                <Label htmlFor="email">Email</Label>
                <div className="relative">
                  <Mail className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                  <Input
                    id="email"
                    type="email"
                    placeholder="you@example.com"
                    autoComplete="email"
                    required
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    className="pl-10"
                  />
                </div>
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
                    required
                    value={password}
                    onChange={(event) => setPassword(event.target.value)}
                    className="pl-10 pr-10"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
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
              </div>

              <div className="flex justify-end">
                <button type="button" className="label-md text-primary">
                  Forgot password?
                </button>
              </div>

              <div className="flex items-center gap-2">
                <Checkbox
                  id="keep-signed-in"
                  checked={keepSignedIn}
                  onCheckedChange={(checked) => setKeepSignedIn(checked)}
                />
                <Label
                  htmlFor="keep-signed-in"
                  className="body-sm font-normal text-on-surface-variant"
                >
                  Keep me signed in for 30 days
                </Label>
              </div>

              <Button type="submit" className="h-11 w-full">
                Sign in
              </Button>
            </form>
          </CardContent>
        </Card>

        <div className="mt-8 flex flex-col items-center gap-4">
          <div className="flex items-center gap-3">
            <a
              href="#"
              className="body-sm text-on-surface-variant hover:text-primary"
            >
              Terms of Service
            </a>
            <Separator orientation="vertical" className="h-3.5" />
            <a
              href="#"
              className="body-sm text-on-surface-variant hover:text-primary"
            >
              Privacy Policy
            </a>
          </div>

          <div className="flex items-center gap-3">
            <a
              href="#"
              className="body-sm text-on-surface-variant hover:text-primary"
            >
              Support
            </a>
            <Separator orientation="vertical" className="h-3.5" />
            <a
              href="#"
              className="body-sm text-on-surface-variant hover:text-primary"
            >
              Safety
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
