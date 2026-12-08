"use server";

import { redirect } from "next/navigation";
import { BackendError, loginUser, registerUser } from "@/lib/backend";
import { endSession, startSession } from "@/lib/session";
import type { Session } from "@/types/auth";

/** Null until a submit fails. The email is returned so the user need not retype it. */
export type AuthFormState = { message: string; email: string } | null;

const read = (formData: FormData, name: string) => String(formData.get(name) ?? "");

async function signIn(
  email: string,
  call: () => Promise<Session>,
): Promise<AuthFormState> {
  try {
    await startSession(await call());
  } catch (error) {
    // Expected failures are shown on the form; anything else is a bug and is rethrown.
    if (error instanceof BackendError) {
      return { message: error.message, email };
    }
    throw error;
  }
  // Called outside the try block: redirect() works by throwing.
  redirect("/");
}

export async function registerAction(
  _previous: AuthFormState,
  formData: FormData,
): Promise<AuthFormState> {
  const email = read(formData, "email");
  return signIn(email, () =>
    registerUser({
      email,
      password: read(formData, "password"),
      confirmPassword: read(formData, "confirmPassword"),
    }),
  );
}

export async function loginAction(
  _previous: AuthFormState,
  formData: FormData,
): Promise<AuthFormState> {
  const email = read(formData, "email");
  return signIn(email, () =>
    loginUser({ email, password: read(formData, "password") }),
  );
}

export async function logoutAction(): Promise<void> {
  await endSession();
  redirect("/");
}
