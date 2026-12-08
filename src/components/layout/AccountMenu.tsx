import Link from "next/link";
import { AccountDropdown } from "@/components/layout/AccountDropdown";
import { logoutAction } from "@/lib/actions/auth";
import { getCurrentUser } from "@/lib/session";
import { UserRound } from "lucide-react";

const iconButton =
  "block rounded-input p-2 hover:bg-black/5 focus-visible:outline-2 focus-visible:outline-accent";

export function SignInLink({ label }: { label: string }) {
  return (
    <Link href="/login" aria-label={label} className={iconButton}>
      <UserRound aria-hidden className="size-6" />
    </Link>
  );
}

/** Right side of the navbar: the sign-in link, or the account dropdown for the logged-in user. */
export async function AccountMenu({ loginLabel }: { loginLabel: string }) {
  const user = await getCurrentUser();
  if (!user) return <SignInLink label={loginLabel} />;

  return <AccountDropdown user={user} logoutAction={logoutAction} />;
}
