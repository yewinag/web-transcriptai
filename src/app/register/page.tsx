import type { Metadata } from "next";
import { Suspense } from "react";
import { AuthForm } from "@/components/auth/AuthForm";
import { registerContent } from "@/data/auth";
import { authByLocale } from "@/data/i18n";
import { registerAction } from "@/lib/actions/auth";
import { getLocale } from "@/lib/locale-server";

export const metadata: Metadata = {
  title: `${registerContent.title} — TranscriptAI`,
};

export default function RegisterPage() {
  return (
    <main className="flex-1">
      <Suspense fallback={null}>
        <RegisterContent />
      </Suspense>
    </main>
  );
}

async function RegisterContent() {
  const locale = await getLocale();
  return <AuthForm content={authByLocale[locale].register} action={registerAction} />;
}
