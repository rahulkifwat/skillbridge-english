"use client";

import { useRouter } from "next/navigation";
import { useTransition } from "react";
import { COPY, LOCALES } from "@/content/copy";
import { LOCALE_COOKIE, LOCALE_MAX_AGE } from "@/lib/locale-constants";

function writeLocaleCookie(value) {
  document.cookie = `${LOCALE_COOKIE}=${value}; path=/; max-age=${LOCALE_MAX_AGE}; samesite=lax`;
}

// Sets the locale cookie and re-renders the server components in the chosen language.
export default function LanguageSwitcher({ locale }) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  const t = COPY[locale];

  function choose(next) {
    if (next === locale) return;
    writeLocaleCookie(next);
    startTransition(() => router.refresh());
  }

  return (
    <div role="group" aria-label={t.language.label} className="inline-flex overflow-hidden rounded-md border border-white/25 text-sm">
      {LOCALES.map((code) => (
        <button
          key={code}
          type="button"
          lang={code}
          aria-pressed={code === locale}
          disabled={pending}
          onClick={() => choose(code)}
          className={`px-3 py-1.5 font-medium ${code === locale ? "bg-white text-ink" : "text-white hover:bg-white/10"}`}
        >
          {t.language[code]}
        </button>
      ))}
    </div>
  );
}
