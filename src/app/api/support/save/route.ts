/**
 * Called by the browser when the customer leaves the website (sendBeacon, which
 * cannot set headers). The login and guest cookies are sent with it, and the finished
 * chat is passed on to the API, which saves it under that owner.
 */
import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { BackendError, saveSupportChat, type SupportChatBody } from "@/lib/backend";
import { isSameOrigin } from "@/lib/same-origin";
import { ACCESS_COOKIE, GUEST_COOKIE } from "@/lib/session-cookies";

/**
 * The cookies are SameSite=lax, but this route accepts POST, so it also checks that
 * the browser says the request came from this site. A missing or different Origin is refused.
 */
export async function POST(request: Request) {
  if (!isSameOrigin(request)) return new NextResponse(null, { status: 403 });

  const chat = (await request.json().catch(() => null)) as SupportChatBody | null;
  if (!chat || typeof chat !== "object") return new NextResponse(null, { status: 400 });

  const jar = await cookies();
  const token = jar.get(ACCESS_COOKIE)?.value;
  const guest = jar.get(GUEST_COOKIE)?.value;
  if (!token && !guest) return new NextResponse(null, { status: 400 });

  try {
    await saveSupportChat(chat, token, guest);
  } catch (error) {
    if (error instanceof BackendError) {
      console.error("Could not save the support chat:", error.message);
      return new NextResponse(null, { status: error.status ?? 502 });
    }
    throw error;
  }
  return new NextResponse(null, { status: 204 });
}
