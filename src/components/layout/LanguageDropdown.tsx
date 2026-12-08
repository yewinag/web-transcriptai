"use client";

import { Check, ChevronDown, Globe } from "lucide-react";
import { useEffect, useId, useRef, useState } from "react";
import type { Locale } from "@/lib/locale";

interface LanguageDropdownProps {
  locale: Locale;
  /** Accessible name of the control, in the visitor's language. */
  label: string;
  options: { locale: Locale; name: string }[];
  /** Server action that saves the choice in a cookie and refreshes the page. */
  action: (formData: FormData) => Promise<void>;
}

/**
 * Navbar language selector: a globe icon with the current language code (EN, MY)
 * that opens a menu of languages. Each option submits the server action, so the
 * choice works without the page reloading in JavaScript. Closes on Escape or an
 * outside click.
 */
export function LanguageDropdown({ locale, label, options, action }: LanguageDropdownProps) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const menuId = useId();

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (event: MouseEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <div ref={rootRef} className="relative">
      <button
        type="button"
        aria-label={label}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-controls={menuId}
        onClick={() => setOpen((value) => !value)}
        className="flex h-10 items-center gap-1.5 rounded-pill px-3 text-sm font-bold text-navy transition-colors hover:bg-black/5 focus-visible:outline-2 focus-visible:outline-brand-strong"
      >
        <Globe aria-hidden className="size-4" />
        <span>{locale.toUpperCase()}</span>
        <ChevronDown aria-hidden className={`size-3.5 transition-transform ${open ? "rotate-180" : ""}`} />
      </button>

      {open && (
        <form
          id={menuId}
          action={action}
          onSubmit={() => setOpen(false)}
          role="menu"
          aria-label={label}
          className="absolute top-full right-0 z-50 mt-2 flex w-48 flex-col rounded-card border border-black/10 bg-white p-1.5 shadow-lg"
        >
          {options.map((option) => {
            const active = option.locale === locale;
            return (
              <button
                key={option.locale}
                type="submit"
                name="locale"
                value={option.locale}
                role="menuitemradio"
                aria-checked={active}
                className="flex items-center justify-between rounded-input px-3 py-2 text-left text-sm font-medium text-navy hover:bg-mint focus-visible:outline-2 focus-visible:outline-brand-strong"
              >
                {option.name}
                {active && <Check aria-hidden className="size-4 text-brand-strong" />}
              </button>
            );
          })}
        </form>
      )}
    </div>
  );
}
