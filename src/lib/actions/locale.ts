"use server";

import { refresh } from "next/cache";
import { cookies } from "next/headers";
import { LOCALE_COOKIE, isLocale } from "@/lib/locale";

const YEAR_SECONDS = 365 * 24 * 60 * 60;

/** Saves the language the user picked in the drawer, then re-renders the page in it. */
export async function setLocaleAction(formData: FormData): Promise<void> {
  const locale = formData.get("locale");
  // Ignore anything that is not a supported language rather than storing it.
  if (!isLocale(locale)) return;

  (await cookies()).set(LOCALE_COOKIE, locale, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: YEAR_SECONDS,
  });
  refresh();
}
