import type { Metadata } from "next";
import { Suspense } from "react";
import { AuthForm } from "@/components/auth/AuthForm";
import { authByLocale } from "@/data/i18n";
import { loginContent } from "@/data/auth";
import { loginAction } from "@/lib/actions/auth";
import { getLocale } from "@/lib/locale-server";

export const metadata: Metadata = {
  title: `${loginContent.title} — TranscriptAI`,
};

export default function LoginPage() {
  return (
    <main className="flex-1">
      <Suspense fallback={null}>
        <LoginContent />
      </Suspense>
    </main>
  );
}

async function LoginContent() {
  const locale = await getLocale();
  return <AuthForm content={authByLocale[locale].login} action={loginAction} />;
}
