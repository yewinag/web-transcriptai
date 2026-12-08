import type { Metadata } from "next";
import Link from "next/link";
import { UserRound } from "lucide-react";
import { Suspense } from "react";
import { PageHeader } from "@/components/ui/PageHeader";
import { UserAvatar } from "@/components/ui/UserAvatar";
import { formatDateTime } from "@/lib/format";
import { requireUser } from "@/lib/session";

export const metadata: Metadata = {
  title: "Account — TranscriptAI",
};

export default function AccountPage() {
  return (
    <main className="flex-1 px-4 py-10 sm:px-6">
      {/* Suspense: reading the session cookie happens at request time. */}
      <Suspense fallback={<p className="text-center text-muted">Loading...</p>}>
        <AccountContent />
      </Suspense>
    </main>
  );
}

async function AccountContent() {
  const user = await requireUser();

  return (
    <div className="mx-auto flex w-full max-w-workspace flex-col gap-6">
      <PageHeader
        icon={UserRound}
        title="Account"
        description="Your profile details."
      />

      <section className="flex flex-col gap-4 rounded-card border border-border bg-white p-6">
        <div className="flex items-center gap-4">
          <UserAvatar user={user} size={72} />
          <h2 className="text-lg font-bold">Profile</h2>
        </div>
        <dl className="grid gap-3 sm:grid-cols-[10rem_1fr]">
          <dt className="font-medium text-muted">Email</dt>
          <dd className="break-all">{user.email}</dd>
          <dt className="font-medium text-muted">Name</dt>
          <dd>{user.name ?? "Not set"}</dd>
          <dt className="font-medium text-muted">Provider</dt>
          <dd>{user.provider}</dd>
          <dt className="font-medium text-muted">Email Verified</dt>
          <dd>{user.emailVerified ? "Yes" : "No"}</dd>
          <dt className="font-medium text-muted">Last Login</dt>
          <dd>{user.lastLoginAt ? formatDateTime(user.lastLoginAt) : "—"}</dd>
          <dt className="font-medium text-muted">Member Since</dt>
          <dd>{formatDateTime(user.createdAt)}</dd>
        </dl>
        <Link
          href="/profile"
          className="w-fit font-bold text-foreground underline underline-offset-4"
        >
          Edit profile
        </Link>
      </section>

      {/* UI only: billing is not available in staging yet. */}
      <section className="flex flex-col gap-4 rounded-card border border-border bg-white p-6">
        <h2 className="text-lg font-bold">Subscription</h2>
        <dl className="grid gap-3 sm:grid-cols-[10rem_1fr]">
          <dt className="font-medium text-muted">Status</dt>
          <dd>—</dd>
          <dt className="font-medium text-muted">Plan</dt>
          <dd>—</dd>
          <dt className="font-medium text-muted">Expires</dt>
          <dd>—</dd>
        </dl>
        <button
          type="button"
          disabled
          className="w-fit rounded-input border border-border px-4 py-2 font-medium text-foreground disabled:cursor-not-allowed disabled:opacity-50"
        >
          Manage billing
        </button>
      </section>

      {/* UI only: account deletion is not available yet. */}
      <section
        aria-labelledby="danger-zone-title"
        className="flex flex-col gap-4 rounded-card border border-error/40 bg-white p-6"
      >
        <h2 id="danger-zone-title" className="text-lg font-bold text-error">
          Danger Zone
        </h2>
        <p className="text-muted">
          Once you delete your account, there is no going back. This action cannot be undone.
        </p>
        <button
          type="button"
          disabled
          className="w-fit rounded-input border border-error px-4 py-2 font-medium text-error disabled:cursor-not-allowed disabled:opacity-50"
        >
          Delete Account
        </button>
      </section>
    </div>
  );
}
