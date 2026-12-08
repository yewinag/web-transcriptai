import Link from "next/link";
import { Suspense } from "react";
import { UrlInput } from "@/components/home/UrlInput";
import { TranscriptWorkspace } from "@/components/transcript/TranscriptWorkspace";
import { homepageData } from "@/data/homepage";
import { BackendError, fetchTranscript } from "@/lib/backend";
import { getSessionToken } from "@/lib/session";

export default function TranscriptPage({
  params,
}: PageProps<"/transcript/[videoId]">) {
  const { hero } = homepageData;

  return (
    <main className="flex-1">
      {/* Compact URL bar: the homepage's white input and green CTA, so paste a new URL without going home. */}
      <section className="border-b border-black/5 bg-white px-4 py-5 sm:px-6">
        <div className="mx-auto flex max-w-workspace justify-center">
          <UrlInput variant="hero" placeholder={hero.inputPlaceholder} buttonLabel={hero.buttonLabel} />
        </div>
      </section>

      <Suspense
        fallback={<p className="px-6 pt-8 text-center text-muted">Loading transcript...</p>}
      >
        <TranscriptContent params={params} />
      </Suspense>
    </main>
  );
}

async function TranscriptContent({
  params,
}: {
  params: Promise<{ videoId: string }>;
}) {
  const { videoId } = await params;
  let transcript;
  try {
    transcript = await fetchTranscript(videoId, await getSessionToken());
  } catch (error) {
    // Expected failures are shown on the page; anything else is a bug and is rethrown.
    if (error instanceof BackendError) {
      return <TranscriptError message={error.message} />;
    }
    throw error;
  }
  return <TranscriptWorkspace transcript={transcript} />;
}

function TranscriptError({ message }: { message: string }) {
  return (
    <div className="mx-auto flex w-full max-w-reading flex-col items-center gap-4 px-6 pt-12 text-center">
      <p role="alert" className="rounded-input bg-white px-4 py-3 text-base text-foreground shadow-sm">
        {message}
      </p>
      <Link href="/" className="font-bold underline underline-offset-4">
        Back to home
      </Link>
    </div>
  );
}
