/**
 * Server-only login session. The backend's tokens live in HttpOnly cookies, so
 * browser JavaScript can never read them. proxy.ts renews the access token.
 */
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { BackendError, fetchUser, logoutUser } from "@/lib/backend";
import {
  ACCESS_COOKIE,
  REFRESH_COOKIE,
  accessCookieOptions,
  refreshCookieOptions,
} from "@/lib/session-cookies";
import type { Session, User } from "@/types/auth";

export async function startSession({ token, refreshToken }: Session): Promise<void> {
  const jar = await cookies();
  jar.set(ACCESS_COOKIE, token, accessCookieOptions());
  jar.set(REFRESH_COOKIE, refreshToken, refreshCookieOptions());
}

export async function getSessionToken(): Promise<string | undefined> {
  return (await cookies()).get(ACCESS_COOKIE)?.value;
}

/** Cancels the refresh token on the backend, then removes both cookies. */
export async function endSession(): Promise<void> {
  const jar = await cookies();
  const refreshToken = jar.get(REFRESH_COOKIE)?.value;
  if (refreshToken) {
    try {
      await logoutUser(refreshToken);
    } catch (error) {
      if (!(error instanceof BackendError)) throw error;
      // Still log out of this browser.
      console.error("Could not cancel the refresh token:", error);
    }
  }
  jar.delete(ACCESS_COOKIE);
  jar.delete(REFRESH_COOKIE);
}

/** The logged-in user, or null. Never trusts the cookie without asking the backend. */
export async function getCurrentUser(): Promise<User | null> {
  const token = await getSessionToken();
  if (!token) return null;

  try {
    return await fetchUser(token);
  } catch (error) {
    if (!(error instanceof BackendError)) throw error;
    // 401: the token expired. Anything else must not break every page.
    if (error.status !== 401) console.error("Could not load the user:", error);
    return null;
  }
}

/** The logged-in user. Guests are sent to the login page. */
export async function requireUser(): Promise<User> {
  const user = await getCurrentUser();
  if (!user) redirect("/login");
  return user;
}
