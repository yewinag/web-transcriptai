/** Types for the backend `/auth` routes and the auth pages. */

export interface User {
  id: string;
  email: string;
  /** Display name; a random ninja name until the user changes it. */
  name: string | null;
  provider: "email" | "google";
  emailVerified: boolean;
  lastLoginAt: string | null;
  createdAt: string;
}

export interface Session {
  user: User;
  /** Lasts 1 day. */
  token: string;
  /** Gets a new token. Lasts 30 days. */
  refreshToken: string;
}

export interface AuthField {
  name: "email" | "password" | "confirmPassword";
  label: string;
  type: "email" | "password";
  autoComplete: string;
  minLength?: number;
  maxLength: number;
}

export interface AuthFormContent {
  title: string;
  fields: AuthField[];
  submitLabel: string;
  switchText: string;
  switchLink: { label: string; href: string };
}
