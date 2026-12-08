/**
 * Server-only guest session for AI limits. A guest has no login; the browser
 * keeps a random token in an HttpOnly cookie, and the backend counts the
 * guest's AI requests against it. A new browser is a new guest.
 */
import { randomBytes } from "node:crypto";
import { cookies } from "next/headers";
import { GUEST_COOKIE, guestCookieOptions } from "@/lib/session-cookies";

const GUEST_TOKEN = /^[A-Za-z0-9_-]{43}$/;

/** Returns this browser's guest token, starting one if needed, and renews its cookie. */
export async function guestSessionToken(): Promise<string> {
  const jar = await cookies();
  const existing = jar.get(GUEST_COOKIE)?.value;
  const token =
    existing && GUEST_TOKEN.test(existing) ? existing : randomBytes(32).toString("base64url");
  jar.set(GUEST_COOKIE, token, guestCookieOptions());
  return token;
}
