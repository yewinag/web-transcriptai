/** Static content of the register and login pages. */
import type { AuthField, AuthFormContent } from "@/types/auth";

const email: AuthField = {
  name: "email",
  label: "Email",
  type: "email",
  autoComplete: "email",
  maxLength: 255,
};

export const registerContent: AuthFormContent = {
  title: "Create account",
  fields: [
    email,
    {
      name: "password",
      label: "Password (at least 8 characters)",
      type: "password",
      autoComplete: "new-password",
      minLength: 8,
      maxLength: 128,
    },
    {
      name: "confirmPassword",
      label: "Confirm password",
      type: "password",
      autoComplete: "new-password",
      maxLength: 128,
    },
  ],
  submitLabel: "Create account",
  switchText: "Already have an account?",
  switchLink: { label: "Sign in", href: "/login" },
};

export const loginContent: AuthFormContent = {
  title: "Sign in",
  fields: [
    email,
    {
      name: "password",
      label: "Password",
      type: "password",
      autoComplete: "current-password",
      maxLength: 128,
    },
  ],
  submitLabel: "Sign in",
  switchText: "New to TranscriptAI?",
  switchLink: { label: "Create account", href: "/register" },
};
