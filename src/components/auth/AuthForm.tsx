"use client";

import Link from "next/link";
import { useActionState, useLayoutEffect, useRef } from "react";
import type { AuthFormState } from "@/lib/actions/auth";
import type { AuthFormContent } from "@/types/auth";

interface AuthFormProps {
  content: AuthFormContent;
  action: (state: AuthFormState, formData: FormData) => Promise<AuthFormState>;
}

/** The register and login form. */
export function AuthForm({ content, action }: AuthFormProps) {
  const [state, formAction, isPending] = useActionState(action, null);
  const formRef = useRef<HTMLFormElement>(null);

  // Routes stay mounted when hidden: do not leave a typed password behind.
  useLayoutEffect(() => {
    const form = formRef.current;
    return () => form?.reset();
  }, []);

  return (
    <div className="mx-auto flex w-full max-w-sm flex-col gap-6 px-4 py-12">
      <h1 className="text-center text-2xl font-extrabold">{content.title}</h1>

      <form ref={formRef} action={formAction} className="flex flex-col gap-4">
        {content.fields.map((field) => (
          <label key={field.name} className="flex flex-col gap-1 font-medium">
            {field.label}
            <input
              name={field.name}
              type={field.type}
              autoComplete={field.autoComplete}
              minLength={field.minLength}
              maxLength={field.maxLength}
              defaultValue={field.name === "email" ? state?.email : undefined}
              required
              className="h-12 w-full rounded-input border border-border bg-white px-4 font-normal focus:outline-2 focus:outline-accent-strong"
            />
          </label>
        ))}

        {state && (
          <p role="alert" className="text-error">
            {state.message}
          </p>
        )}

        <button
          type="submit"
          disabled={isPending}
          aria-busy={isPending}
          className="h-12 rounded-input bg-accent font-bold shadow-sm transition-colors hover:bg-accent-soft-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground disabled:cursor-not-allowed disabled:opacity-50"
        >
          {content.submitLabel}
        </button>
      </form>

      <p className="text-center text-muted">
        {content.switchText}{" "}
        <Link
          href={content.switchLink.href}
          className="font-bold text-foreground underline underline-offset-4"
        >
          {content.switchLink.label}
        </Link>
      </p>
    </div>
  );
}
