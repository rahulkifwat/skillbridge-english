import { cookies } from "next/headers";
import { COPY, DEFAULT_LOCALE, LOCALES } from "@/content/copy";
import { LOCALE_COOKIE } from "@/lib/locale-constants";

export { LOCALE_COOKIE };

export function normalizeLocale(value) {
  return LOCALES.includes(value) ? value : DEFAULT_LOCALE;
}

// Server-side: the locale comes from the cookie so every page renders in the chosen language
// on first paint (no English flash, correct html lang).
export async function getLocale() {
  const store = await cookies();
  return normalizeLocale(store.get(LOCALE_COOKIE)?.value);
}

export function copyFor(locale) {
  return COPY[normalizeLocale(locale)];
}
