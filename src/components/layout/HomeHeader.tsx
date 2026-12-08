import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import type { NavbarContent } from "@/types/homepage";

interface HomeHeaderProps {
  content: NavbarContent;
  account: ReactNode;
  /** The language dropdown, rendered on the server. */
  languageMenu: ReactNode;
}

/** The navbar links shown on the homepage (Hero V2: Home, Features, FAQ). */
function homeLinks(content: NavbarContent) {
  return content.menu.filter((item) => item.href !== "/#how-it-works");
}

/**
 * Homepage navbar: a white bar with the logo on the left, links in the centre
 * and the language selector and account on the right. There is no side drawer
 * here. On small screens the links move to a row under the bar.
 */
export function HomeHeader({ content, account, languageMenu }: HomeHeaderProps) {
  const links = homeLinks(content);

  return (
    <header className="border-b border-black/5 bg-white shadow-[0_1px_0_rgba(15,23,42,0.04)]">
      <div className="mx-auto flex h-(--nav-height) max-w-workspace items-center gap-4 px-4 sm:px-6">
        <Link
          href="/"
          className="flex shrink-0 items-center gap-2 text-xl font-extrabold tracking-tight text-navy focus-visible:outline-2 focus-visible:outline-brand-strong"
        >
          <Image src="/logo.svg" alt="" width={28} height={28} className="size-7" />
          {content.logo}
        </Link>

        <nav aria-label="Main" className="hidden flex-1 justify-center md:flex">
          <ul className="flex items-center gap-8">
            {links.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="text-sm font-semibold text-navy/80 transition-colors hover:text-brand-strong focus-visible:outline-2 focus-visible:outline-brand-strong"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="ml-auto flex items-center gap-2 md:ml-0">
          {languageMenu}
          <div className="min-w-0">{account}</div>
        </div>
      </div>

      <nav aria-label="Main" className="border-t border-black/5 md:hidden">
        <ul className="flex justify-center gap-6 overflow-x-auto px-4 py-2">
          {links.map((item) => (
            <li key={item.href} className="shrink-0">
              <Link
                href={item.href}
                className="text-sm font-semibold text-navy/80 hover:text-brand-strong focus-visible:outline-2 focus-visible:outline-brand-strong"
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
