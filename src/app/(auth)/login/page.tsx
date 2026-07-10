import Image from "next/image";

import { LoginFooterLinks } from "./_components/LoginFooterLinks";
import { LoginForm } from "./_components/LoginForm";

export default function LoginPage() {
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

        <LoginForm />
        <LoginFooterLinks />
      </div>
    </div>
  );
}
