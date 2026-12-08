/**
 * Renews an expired access token with the refresh token before the page runs.
 * It happens here because Server Components cannot set cookies.
 */
import { NextResponse, type NextRequest } from "next/server";
import { BackendError, refreshAccessToken } from "@/lib/backend";
import {
  ACCESS_COOKIE,
  REFRESH_COOKIE,
  accessCookieOptions,
  isFresh,
} from "@/lib/session-cookies";

export async function proxy(request: NextRequest) {
  const refreshToken = request.cookies.get(REFRESH_COOKIE)?.value;
  if (!refreshToken || isFresh(request.cookies.get(ACCESS_COOKIE)?.value)) {
    return NextResponse.next();
  }

  let token: string | null;
  try {
    ({ token } = await refreshAccessToken(refreshToken));
  } catch (error) {
    if (!(error instanceof BackendError)) throw error;
    if (error.status !== 401) {
      // Backend unavailable: keep the cookies and try again on the next request.
      console.error("Could not refresh the login:", error);
      return NextResponse.next();
    }
    // The refresh token is expired or cancelled: the user is logged out.
    token = null;
  }

  // Change the request too, so the page or action now running sees the result.
  if (token) {
    request.cookies.set(ACCESS_COOKIE, token);
  } else {
    request.cookies.delete(ACCESS_COOKIE);
    request.cookies.delete(REFRESH_COOKIE);
  }
  const response = NextResponse.next({ request });

  // Never write browser cookies on a POST (a Server Action): it would override
  // the cookies the action itself sets, undoing a logout or a login. The next
  // page load saves them instead.
  if (request.method === "POST") return response;

  if (token) {
    response.cookies.set(ACCESS_COOKIE, token, accessCookieOptions());
  } else {
    response.cookies.delete(ACCESS_COOKIE);
    response.cookies.delete(REFRESH_COOKIE);
  }
  return response;
}

export const config = {
  // Pages and Server Actions, not static files.
  matcher: ["/((?!_next/static|_next/image|.*\\.).*)"],
};
