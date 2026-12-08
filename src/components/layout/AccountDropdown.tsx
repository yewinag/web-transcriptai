"use client";

import { Info } from "lucide-react";
import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";
import { UserAvatar } from "@/components/ui/UserAvatar";
import type { User } from "@/types/auth";

interface AccountDropdownProps {
  user: User;
  logoutAction: () => Promise<void>;
}

/** Menu links. Items without an href are not built yet and do nothing. */
const MENU_ITEMS: { label: string; href?: string }[] = [
  { label: "My Library", href: "/library" },
  { label: "Account", href: "/account" },
  { label: "Feedback" },
];

/**
 * Account icon in the navbar and its dropdown: the email, the display name,
 * the profile link, planned items and Logout. Closes on Escape or an outside click.
 */
export function AccountDropdown({ user, logoutAction }: AccountDropdownProps) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const panelId = useId();

  useEffect(() => {
    if (!open) return;

    const closeOnOutsidePress = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    };
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      buttonRef.current?.focus();
    };

    document.addEventListener("pointerdown", closeOnOutsidePress);
    document.addEventListener("keydown", closeOnEscape);
    return () => {
      document.removeEventListener("pointerdown", closeOnOutsidePress);
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, [open]);

  return (
    <div ref={rootRef} className="relative">
      <button
        ref={buttonRef}
        type="button"
        aria-label="Account menu"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((value) => !value)}
        className="block rounded-full p-0.5 hover:bg-black/5 focus-visible:outline-2 focus-visible:outline-accent"
      >
        <UserAvatar user={user} size={36} />
      </button>

      {open && (
        <div
          id={panelId}
          className="absolute top-full right-0 z-50 mt-2 flex w-64 flex-col rounded-card bg-white p-4 text-left text-foreground shadow-lg ring-1 ring-black/5"
        >
          <div className="flex items-center gap-3">
            <UserAvatar user={user} size={48} />
            <div className="flex min-w-0 flex-col">
              <p className="flex items-center gap-1.5 text-sm font-bold text-muted">
                <span className="truncate" title={user.email}>
                  {user.email}
                </span>
                <Info aria-hidden className="size-3.5 shrink-0 text-accent-strong" />
              </p>
              {user.name && <p className="mt-1 text-base">{user.name}</p>}
            </div>
          </div>

          <ul className="mt-3 flex flex-col">
            {MENU_ITEMS.map(({ label, href }) => (
              <li key={label}>
                {href ? (
                  <Link
                    href={href}
                    onClick={() => setOpen(false)}
                    className="block rounded-input px-2 py-2 text-base hover:bg-black/5 focus-visible:outline-2 focus-visible:outline-accent"
                  >
                    {label}
                  </Link>
                ) : (
                  <span aria-disabled="true" className="block rounded-input px-2 py-2 text-base">
                    {label}
                  </span>
                )}
              </li>
            ))}
            <li>
              <form action={logoutAction}>
                <button
                  type="submit"
                  className="w-full rounded-input px-2 py-2 text-left text-base hover:bg-black/5 focus-visible:outline-2 focus-visible:outline-accent"
                >
                  Logout
                </button>
              </form>
            </li>
          </ul>
        </div>
      )}
    </div>
  );
}
