/**
 * The two login cookies, shared by lib/session.ts and proxy.ts. Both are
 * HttpOnly, so browser JavaScript can never read them.
 */
export const ACCESS_COOKIE = "transcriptai_session";
export const REFRESH_COOKIE = "transcriptai_refresh";
/** A guest's browser session, for AI limits. A new browser is a new guest. */
export const GUEST_COOKIE = "transcriptai_guest";

const DAY_SECONDS = 24 * 60 * 60;
/** Renew this long before expiry, so a token cannot die in the middle of a page. */
const EARLY_SECONDS = 60;

const options = (maxAge: number) => ({
  httpOnly: true,
  sameSite: "lax" as const,
  secure: process.env.NODE_ENV === "production",
  path: "/",
  maxAge,
});

/** Same lifetimes as the backend's tokens. */
export const accessCookieOptions = () => options(DAY_SECONDS);
export const refreshCookieOptions = () => options(30 * DAY_SECONDS);
/** Renewed on each AI request, so a guest session lasts 7 days without a visit. */
export const guestCookieOptions = () => options(7 * DAY_SECONDS);

/**
 * Whether the access token is still usable. Only reads its expiry time: the
 * backend is what verifies the token.
 */
export function isFresh(token: string | undefined, now = Date.now()): boolean {
  const payload = token?.split(".")[1];
  if (!payload) return false;
  try {
    const { exp } = JSON.parse(Buffer.from(payload, "base64url").toString()) as {
      exp?: number;
    };
    return typeof exp === "number" && exp - EARLY_SECONDS > now / 1000;
  } catch (error) {
    if (error instanceof SyntaxError) return false; // not a JWT
    throw error;
  }
}
