import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { Suspense } from "react";
import { ProfileForm } from "@/components/auth/ProfileForm";
import { profileContent } from "@/data/profile";
import { getCurrentUser } from "@/lib/session";

export const metadata: Metadata = {
  title: `${profileContent.title} — TranscriptAI`,
};

export default function ProfilePage() {
  return (
    <main className="flex-1">
      <div className="mx-auto flex w-full max-w-sm flex-col gap-6 px-4 py-12">
        <h1 className="text-center text-2xl font-extrabold">{profileContent.title}</h1>
        {/* Suspense: reading the session cookie happens at request time. */}
        <Suspense fallback={<p className="text-center text-muted">Loading...</p>}>
          <Profile />
        </Suspense>
      </div>
    </main>
  );
}

async function Profile() {
  const user = await getCurrentUser();
  if (!user) redirect("/login");
  // Keyed: a form kept from another account must not show its name.
  return <ProfileForm key={user.id} user={user} />;
}
