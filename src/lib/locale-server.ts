import { cookies, headers } from "next/headers";
import { LOCALE_COOKIE, type Locale, negotiateLocale } from "@/lib/locale";

/** The page language for this request. Reads cookies and headers, so call it inside a Suspense boundary. */
export async function getLocale(): Promise<Locale> {
  const cookie = (await cookies()).get(LOCALE_COOKIE)?.value;
  const acceptLanguage = (await headers()).get("accept-language");
  return negotiateLocale(cookie, acceptLanguage);
}
