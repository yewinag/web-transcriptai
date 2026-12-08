"use client";

import { useActionState } from "react";
import { profileContent } from "@/data/profile";
import { updateNameAction } from "@/lib/actions/profile";
import type { User } from "@/types/auth";

/** Shows the account's email and lets the user change their name. */
export function ProfileForm({ user }: { user: User }) {
  const [state, formAction, isPending] = useActionState(updateNameAction, null);

  return (
    <form action={formAction} className="flex flex-col gap-4">
      <p className="flex flex-col gap-1">
        <span className="font-medium">{profileContent.emailLabel}</span>
        <span className="break-all text-muted">{user.email}</span>
      </p>

      <label className="flex flex-col gap-1 font-medium">
        {profileContent.nameLabel}
        <input
          name="name"
          type="text"
          autoComplete="nickname"
          maxLength={profileContent.maxNameLength}
          defaultValue={state?.name ?? user.name ?? ""}
          required
          className="h-12 w-full rounded-input border border-border bg-white px-4 font-normal focus:outline-2 focus:outline-accent-strong"
        />
      </label>

      {state && (
        <p
          role={state.ok ? "status" : "alert"}
          className={state.ok ? "text-pill-green" : "text-error"}
        >
          {state.ok ? profileContent.savedMessage : state.message}
        </p>
      )}

      <button
        type="submit"
        disabled={isPending}
        aria-busy={isPending}
        className="h-12 rounded-input bg-accent font-bold shadow-sm transition-colors hover:bg-accent-soft-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground disabled:cursor-not-allowed disabled:opacity-50"
      >
        {profileContent.submitLabel}
      </button>
    </form>
  );
}
