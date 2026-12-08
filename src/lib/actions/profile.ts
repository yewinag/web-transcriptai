"use server";

import { refresh } from "next/cache";
import { redirect } from "next/navigation";
import { BackendError, updateUserName } from "@/lib/backend";
import { getSessionToken } from "@/lib/session";

/** Null until the first save. `name` keeps what the user typed. */
export type ProfileFormState = {
  ok: boolean;
  message: string;
  name: string;
} | null;

export async function updateNameAction(
  _previous: ProfileFormState,
  formData: FormData,
): Promise<ProfileFormState> {
  const token = await getSessionToken();
  if (!token) redirect("/login");

  const name = String(formData.get("name") ?? "");
  let saved: string;
  try {
    saved = (await updateUserName(token, name)).name ?? "";
  } catch (error) {
    if (!(error instanceof BackendError)) throw error;
    // The login expired: only signing in again can fix it.
    if (error.status === 401) redirect("/login");
    return { ok: false, message: error.message, name };
  }

  // The navbar shows the name too.
  refresh();
  return { ok: true, message: "", name: saved };
}
