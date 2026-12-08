# Login and refresh tokens: frontend guide

The Next.js app in `fe/` already implements this. Read it before changing anything about login, or to build the same thing in another client.

## The two tokens

| Token | Lasts | Used for | Cookie |
|---|---|---|---|
| Access token (`token`, a JWT) | 1 day | `Authorization: Bearer <token>` on requests | `transcriptai_session` |
| Refresh token (`refreshToken`, a random string) | 30 days from login | getting a new access token, and logout | `transcriptai_refresh` |

The 30 days are not extended by use. After that the user logs in again.

## Rules

1. **Call the backend from the server only.** Every request needs `x-api-key`, and that key must never reach the browser (no `NEXT_PUBLIC_`).
2. **Keep both tokens in HttpOnly cookies.** Never use `localStorage`, and never pass a token to a Client Component.
3. **Send the refresh token only to `/auth/refresh` and `/auth/logout`.**

## API

All requests need the header `x-api-key`. Bodies are JSON.

### Register and login

```
POST /auth/register   { "email", "password", "confirmPassword" }   -> 201
POST /auth/login      { "email", "password" }                      -> 200
```

```json
{
  "user": {
    "id": "12",
    "email": "someone@example.com",
    "name": "swift-falcon",
    "provider": "email",
    "emailVerified": false,
    "lastLoginAt": "2026-12-07T15:03:00.000Z",
    "createdAt": "2026-12-07T15:03:00.000Z"
  },
  "token": "<access token>",
  "refreshToken": "<refresh token>"
}
```

### Get a new access token

```
POST /auth/refresh    { "refreshToken": "..." }   -> 200 { "token": "<new access token>" }
```

- The refresh token stays the same. Do not expect a new one.
- Several requests may refresh at the same time. That is safe.
- `401` means the refresh token is expired or cancelled.

### Logout

```
POST /auth/logout     { "refreshToken": "..." }   -> 204, no body
```

It cancels the refresh token. An access token that was already copied keeps working until it expires.

## What to do with errors

| Result of `/auth/refresh` | Meaning | Action |
|---|---|---|
| `200` | renewed | save the new access token |
| `401` | login is over | delete both cookies, treat the user as a guest |
| network error or `5xx` | backend problem | **keep the cookies** and try again on the next request |

A wrong `x-api-key` also returns `401` ("Missing or invalid API key."). The current code does not tell the two apart, so a wrong key in `fe/.env` logs users out. Check the key first if everyone is suddenly signed out.

## How it works in this app

```
Browser request
  -> src/proxy.ts            access token missing or expiring within 60s?
       -> POST /auth/refresh   yes: get a new one
  -> page or Server Action   reads the access cookie as usual
```

| File | Job |
|---|---|
| `src/proxy.ts` | renews the access token before a page or action runs |
| `src/lib/session-cookies.ts` | cookie names, lifetimes, expiry check |
| `src/lib/session.ts` | `startSession`, `getSessionToken`, `endSession`, `getCurrentUser`, `requireUser` |
| `src/lib/backend.ts` | all backend calls |
| `src/lib/actions/auth.ts` | register, login and logout actions |

Renewal is in the proxy because Server Components can read cookies but cannot set them.

### Adding a page that needs a login

You do not handle refresh yourself. Use the helpers:

```tsx
import { Suspense } from "react";
import { requireUser } from "@/lib/session";

export default function Page() {
  return (
    // Needed: reading cookies happens at request time.
    <Suspense fallback={<p>Loading...</p>}>
      <Content />
    </Suspense>
  );
}

async function Content() {
  const user = await requireUser(); // guests go to /login
  return <p>Hello {user.name}</p>;
}
```

### Calling a protected route

Add a function in `src/lib/backend.ts`, then pass it the access token:

```ts
const token = await getSessionToken();
if (!token) redirect("/login");
const history = await fetchHistory(token, 1);
```

## Do not break this

**The proxy must not write browser cookies on `POST` requests.** Server Actions are POSTs. If the proxy sets a cookie on the response, it overrides what the action sets, so logout or login silently fails. On a POST the proxy only changes the request, and the next page load saves the cookie.

Also:

- If you change the `matcher` in `proxy.ts`, a path you exclude also stops refreshing for the Server Actions on that page.
- If the backend changes a token lifetime, update `src/lib/session-cookies.ts` to match.

## Test it by hand

Sign in, then open DevTools, Application, Cookies.

| Do this | Expected |
|---|---|
| Delete `transcriptai_session`, reload | still signed in, cookie is back |
| Change `transcriptai_refresh`, delete `transcriptai_session`, reload | signed out |
| Delete `transcriptai_session`, then click Logout | signed out |
| Stop the backend, reload, start it, reload | signed in again |

There are no automated frontend tests yet.
