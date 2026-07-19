import type { Metadata, Viewport } from "next";
import { Geist_Mono, Inter, Manrope } from "next/font/google";
import NextTopLoader from "nextjs-toploader";
import "./globals.css";

import { InstallPwaBanner } from "@/components/pwa/install-pwa-banner";
import { ServiceWorkerRegister } from "@/components/pwa/service-worker-register";
import { Toaster } from "@/components/ui/sonner";
import { QueryProvider } from "@/providers/QueryProvider";

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
});

const manrope = Manrope({
  variable: "--font-heading",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Daily Bites",
  description: "Food delivery manager",
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "DailyBites",
  },
  icons: {
    apple: "/icons/apple-touch-icon.png",
  },
};

export const viewport: Viewport = {
  themeColor: "#00288e",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${manrope.variable} ${geistMono.variable} h-full antialiased`}
    >
      {/* suppressHydrationWarning: browser extensions (e.g. ColorZilla's
          cz-shortcut-listen) inject attributes into <body> before React
          hydrates, triggering false-positive mismatch warnings. This only
          suppresses attribute diffs on <body> itself, not its children. */}
      <body className="min-h-full flex flex-col" suppressHydrationWarning>
        <NextTopLoader color="#00288e" height={3} showSpinner={false} />
        <QueryProvider>{children}</QueryProvider>
        <Toaster />
        <InstallPwaBanner />
        <ServiceWorkerRegister />
      </body>
    </html>
  );
}
