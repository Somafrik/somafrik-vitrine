"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/Button";

const STORAGE_KEY = "somafrik_cookie_consent";

export function CookieBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      const stored = window.localStorage.getItem(STORAGE_KEY);
      if (!stored) setVisible(true);
    } catch {
      setVisible(true);
    }
  }, []);

  function decide(value: "accepted" | "refused") {
    try {
      window.localStorage.setItem(STORAGE_KEY, value);
    } catch {
      /* stockage indisponible : on ferme quand meme */
    }
    setVisible(false);
  }

  if (!visible) return null;

  return (
    <div
      role="dialog"
      aria-live="polite"
      aria-label="Consentement aux cookies"
      className="fixed inset-x-0 bottom-0 z-50 p-4"
    >
      <div className="mx-auto max-w-3xl rounded-2xl border border-brand-100 bg-white p-5 shadow-xl">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-ink-soft">
            Nous utilisons des cookies pour mesurer l&apos;audience de maniere
            anonyme et ameliorer votre experience. Voir notre{" "}
            <Link href="/politique-cookies" className="link-underline text-ink">
              politique de cookies
            </Link>
            .
          </p>
          <div className="flex shrink-0 gap-2">
            <Button variant="secondary" size="md" onClick={() => decide("refused")}>
              Refuser
            </Button>
            <Button variant="primary" size="md" onClick={() => decide("accepted")}>
              Accepter
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
