/**
 * Page language. Shared by the server and the browser (no server-only imports here).
 *
 * Choice order: the language the user picked in the drawer (cookie), then the
 * browser's language preference, then English.
 */

export const LOCALES = ["en", "my"] as const;
export type Locale = (typeof LOCALES)[number];

export const DEFAULT_LOCALE: Locale = "en";
export const LOCALE_COOKIE = "transcriptai_locale";

export function isLocale(value: unknown): value is Locale {
  return typeof value === "string" && (LOCALES as readonly string[]).includes(value);
}

/**
 * Picks the locale from the cookie and the Accept-Language header. The first
 * listed language that is English or Burmese wins; anything else is English.
 */
export function negotiateLocale(
  cookieValue: string | undefined,
  acceptLanguage: string | null,
): Locale {
  if (isLocale(cookieValue)) return cookieValue;

  for (const part of (acceptLanguage ?? "").split(",")) {
    const tag = part.split(";")[0].trim().toLowerCase();
    if (tag === "my" || tag.startsWith("my-")) return "my";
    if (tag === "en" || tag.startsWith("en-")) return "en";
  }
  return DEFAULT_LOCALE;
}
