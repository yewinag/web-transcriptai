import type { ReactNode } from "react";
import { HomeHeader } from "@/components/layout/HomeHeader";
import type { NavbarContent } from "@/types/homepage";

interface NavbarProps {
  content: NavbarContent;
  /** Sign-in link or the logged-in user, rendered on the server. */
  account: ReactNode;
  /** The language dropdown, rendered on the server. */
  languageMenu: ReactNode;
}

/** The site header on every page: the white Hero V2 navbar. */
export function Navbar({ content, account, languageMenu }: NavbarProps) {
  return <HomeHeader content={content} account={account} languageMenu={languageMenu} />;
}
