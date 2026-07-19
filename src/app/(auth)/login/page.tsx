import Image from "next/image";
import { BarChart3, Receipt, Truck, UtensilsCrossed } from "lucide-react";

import { LoginFooterLinks } from "./_components/LoginFooterLinks";
import { LoginForm } from "./_components/LoginForm";

const FEATURES = [
  { icon: Truck, label: "Track every delivery in real time" },
  { icon: UtensilsCrossed, label: "Organize meal plans and menus" },
  { icon: Receipt, label: "Generate invoices automatically" },
  { icon: BarChart3, label: "See performance at a glance" },
];

export default function LoginPage() {
  return (
    <div className="flex min-h-full flex-1">
      <div className="relative hidden w-1/2 flex-col justify-between overflow-hidden bg-primary p-12 text-primary-foreground lg:flex">
        <div
          aria-hidden
          className="pointer-events-none absolute -top-24 -right-24 size-96 rounded-full bg-white/10 blur-3xl"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute -bottom-32 -left-16 size-80 rounded-full bg-white/10 blur-3xl"
        />

        <div className="relative z-10 flex items-center gap-2">
          <Image
            src="/icons/icon-maskable-192.png"
            alt=""
            width={32}
            height={32}
            className="rounded-lg"
          />
          <span className="font-heading text-lg font-semibold">DailyBites</span>
        </div>

        <div className="relative z-10 flex max-w-md flex-col gap-6">
          <h2 className="headline-lg">
            Run your kitchen&apos;s deliveries from one place.
          </h2>
          <p className="body-lg text-primary-foreground/80">
            Manage customers, meal plans, deliveries, and invoices — built for
            vendors who deliver every day.
          </p>
          <ul className="flex flex-col gap-3">
            {FEATURES.map((feature) => (
              <li key={feature.label} className="flex items-center gap-3">
                <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-white/15">
                  <feature.icon className="size-4" />
                </span>
                <span className="body-md">{feature.label}</span>
              </li>
            ))}
          </ul>
        </div>

        <p className="relative z-10 body-sm text-primary-foreground/60">
          &copy; {new Date().getFullYear()} DailyBites. All rights reserved.
        </p>
      </div>

      <div className="flex flex-1 flex-col items-center justify-center bg-background px-4 py-12">
        <div className="w-full max-w-sm">
          <div className="flex flex-col items-center gap-2 text-center">
            <Image
              src="/logos/logo.png"
              alt="Daily Bites"
              width={72}
              height={72}
              priority
            />
            <h1 className="headline-lg-mobile text-on-surface">Welcome back</h1>
            <p className="body-sm text-muted-foreground">
              Sign in to manage your kitchen&apos;s deliveries
            </p>
          </div>

          <LoginForm />
          <LoginFooterLinks />
        </div>
      </div>
    </div>
  );
}
