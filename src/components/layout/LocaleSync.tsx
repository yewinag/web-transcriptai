"use client";

import { useEffect } from "react";
import type { Locale } from "@/lib/locale";

/** Keeps the document's lang attribute in step with the page language. */
export function LocaleSync({ locale }: { locale: Locale }) {
  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);
  return null;
}
