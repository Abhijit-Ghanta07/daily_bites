"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { Download, Share, X } from "lucide-react";

import { Button } from "@/components/ui/button";
import type { BeforeInstallPromptEvent } from "@/types/pwa";

const DISMISS_KEY = "dailybites:install-banner-dismissed-at";
const DISMISS_FOR_MS = 14 * 24 * 60 * 60 * 1000; // 14 days

type PromptState =
  | { kind: "hidden" }
  | { kind: "ios" }
  | { kind: "install"; event: BeforeInstallPromptEvent };

function isStandalone() {
  return (
    window.matchMedia("(display-mode: standalone)").matches ||
    (window.navigator as { standalone?: boolean }).standalone === true
  );
}

function isIosSafari() {
  const ua = window.navigator.userAgent.toLowerCase();
  const isIos = /iphone|ipad|ipod/.test(ua);
  const isSafari = /safari/.test(ua) && !/crios|fxios|edgios/.test(ua);
  return isIos && isSafari;
}

function wasRecentlyDismissed() {
  const dismissedAt = localStorage.getItem(DISMISS_KEY);
  if (!dismissedAt) return false;
  return Date.now() - Number(dismissedAt) < DISMISS_FOR_MS;
}

export function InstallPwaBanner() {
  const [state, setState] = useState<PromptState>({ kind: "hidden" });

  useEffect(() => {
    if (isStandalone() || wasRecentlyDismissed()) return;

    if (isIosSafari()) {
      // Client-only UA check — can't run during SSR, so it's read once on
      // mount rather than derived during render.
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setState({ kind: "ios" });
      return;
    }

    const handleBeforeInstallPrompt = (event: Event) => {
      event.preventDefault();
      setState({ kind: "install", event: event as BeforeInstallPromptEvent });
    };

    const handleAppInstalled = () => setState({ kind: "hidden" });

    window.addEventListener("beforeinstallprompt", handleBeforeInstallPrompt);
    window.addEventListener("appinstalled", handleAppInstalled);

    return () => {
      window.removeEventListener("beforeinstallprompt", handleBeforeInstallPrompt);
      window.removeEventListener("appinstalled", handleAppInstalled);
    };
  }, []);

  function dismiss() {
    localStorage.setItem(DISMISS_KEY, String(Date.now()));
    setState({ kind: "hidden" });
  }

  async function handleInstall() {
    if (state.kind !== "install") return;
    await state.event.prompt();
    await state.event.userChoice;
    // The prompt can only be used once regardless of the user's choice.
    setState({ kind: "hidden" });
  }

  const visible = state.kind !== "hidden";
  const showIosHint = state.kind === "ios";

  return (
    <div
      className={`fixed inset-x-4 bottom-4 z-50 mx-auto max-w-sm transition-all duration-300 ease-out sm:right-4 sm:left-auto ${
        visible
          ? "translate-y-0 opacity-100"
          : "pointer-events-none translate-y-6 opacity-0"
      }`}
      style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
      aria-hidden={!visible}
    >
      <div className="relative flex items-center gap-3 rounded-xl bg-card p-4 text-card-foreground shadow-lg ring-1 ring-foreground/15">
        <button
          type="button"
          onClick={dismiss}
          aria-label="Dismiss"
          className="absolute top-2 right-2 rounded-full p-1 text-muted-foreground hover:bg-muted hover:text-foreground"
        >
          <X className="size-3.5" />
        </button>

        <Image
          src="/icons/icon-192.png"
          alt="DailyBites"
          width={48}
          height={48}
          className="shrink-0 rounded-xl ring-1 ring-foreground/10"
        />

        <div className="flex flex-1 flex-col gap-2 pr-4">
          <div>
            <p className="label-md text-foreground">Install DailyBites</p>
            <p className="body-sm text-muted-foreground">
              {showIosHint
                ? "Tap Share, then “Add to Home Screen” for quick, full-screen access."
                : "Add to your home screen for quick, full-screen access."}
            </p>
          </div>

          {showIosHint ? (
            <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
              <Share className="size-3.5" />
              <span>Share &rarr; Add to Home Screen</span>
            </div>
          ) : (
            <Button size="sm" onClick={handleInstall} className="self-start">
              <Download />
              Install
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
