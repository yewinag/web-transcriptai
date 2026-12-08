import { Suspense } from "react";
import { AccountMenu, SignInLink } from "@/components/layout/AccountMenu";
import { Footer } from "@/components/layout/Footer";
import { LanguageDropdown } from "@/components/layout/LanguageDropdown";
import { LocaleSync } from "@/components/layout/LocaleSync";
import { Navbar } from "@/components/layout/Navbar";
import { LANGUAGE_OPTIONS, homepageByLocale, navUiByLocale } from "@/data/i18n";
import { setLocaleAction } from "@/lib/actions/locale";
import { getLocale } from "@/lib/locale-server";

/** The navbar in the visitor's language. Reads the locale, so it renders inside a Suspense boundary. */
export async function LocalizedNavbar() {
  const locale = await getLocale();
  const content = homepageByLocale[locale].navbar;
  const ui = navUiByLocale[locale];

  return (
    <>
      <LocaleSync locale={locale} />
      <Navbar
        content={content}
        account={
          // Suspense: reading the session cookie happens at request time.
          <Suspense fallback={<SignInLink label={content.loginLabel} />}>
            <AccountMenu loginLabel={content.loginLabel} />
          </Suspense>
        }
        languageMenu={
          <LanguageDropdown
            locale={locale}
            label={ui.languageLabel}
            options={LANGUAGE_OPTIONS}
            action={setLocaleAction}
          />
        }
      />
    </>
  );
}

/** The footer in the visitor's language. */
export async function LocalizedFooter() {
  const locale = await getLocale();
  const homepage = homepageByLocale[locale];
  return <Footer content={homepage.footer} brand={homepage.navbar.logo} />;
}
