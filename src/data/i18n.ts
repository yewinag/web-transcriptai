/**
 * Content for each language. Pages pick their entry with the locale from
 * lib/locale.ts. Text not listed here is still English.
 */
import type { Locale } from "@/lib/locale";
import { loginContent, registerContent } from "@/data/auth";
import { loginContentMy, registerContentMy } from "@/data/auth.my";
import { homepageData } from "@/data/homepage";
import { homepageDataMy } from "@/data/homepage.my";
import type { AuthFormContent } from "@/types/auth";
import type { HomepageData } from "@/types/homepage";

export const homepageByLocale: Record<Locale, HomepageData> = {
  en: homepageData,
  my: homepageDataMy,
};

export const authByLocale: Record<
  Locale,
  { login: AuthFormContent; register: AuthFormContent }
> = {
  en: { login: loginContent, register: registerContent },
  my: { login: loginContentMy, register: registerContentMy },
};

export interface NavUiText {
  openMenu: string;
  closeMenu: string;
  languageLabel: string;
}

export const navUiByLocale: Record<Locale, NavUiText> = {
  en: { openMenu: "Open menu", closeMenu: "Close menu", languageLabel: "Language" },
  my: { openMenu: "မီနူး ဖွင့်ရန်", closeMenu: "မီနူး ပိတ်ရန်", languageLabel: "ဘာသာစကား" },
};

/** Shown in the drawer. Each language is named in its own script. */
export const LANGUAGE_OPTIONS: { locale: Locale; name: string; flag: string }[] = [
  { locale: "en", name: "English", flag: "🇬🇧" },
  { locale: "my", name: "မြန်မာ", flag: "🇲🇲" },
];
