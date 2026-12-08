import type { Metadata } from "next";
import { Library, Search } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { redirect } from "next/navigation";
import { Suspense } from "react";
import { PageHeader } from "@/components/ui/PageHeader";
import { libraryContent } from "@/data/library";
import { BackendError, fetchHistory } from "@/lib/backend";
import { formatDateTime, formatTimestamp } from "@/lib/format";
import { getSessionToken, requireUser } from "@/lib/session";
import type { HistoryItem, HistoryPage } from "@/types/history";

export const metadata: Metadata = {
  title: "My Library — TranscriptAI",
};

export default function LibraryPage({ searchParams }: PageProps<"/library">) {
  return (
    <main className="flex-1 px-4 py-10 sm:px-6">
      {/* Suspense: the session cookie and ?page= are read at request time. */}
      <Suspense fallback={<p className="text-center text-muted">Loading...</p>}>
        <LibraryContent searchParams={searchParams} />
      </Suspense>
    </main>
  );
}

async function LibraryContent({
  searchParams,
}: {
  searchParams: PageProps<"/library">["searchParams"];
}) {
  const user = await requireUser();
  const { page } = await searchParams;

  return (
    <div className="mx-auto flex w-full max-w-workspace flex-col gap-6">
      <PageHeader
        icon={Library}
        title="My Library"
        description="Your saved content, in one place."
        aside={
          <>
            Signed in as <strong>{user.name ?? user.email}</strong>
          </>
        }
      />

      {/* Search is not supported by the backend yet. */}
      <label className="relative block">
        <Search aria-hidden className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted" />
        <input
          type="search"
          disabled
          placeholder="Search by video title or generated content..."
          aria-label="Search your library"
          className="h-11 w-full rounded-input border border-border bg-white pr-3 pl-9 text-sm placeholder:text-muted disabled:cursor-not-allowed disabled:opacity-50"
        />
      </label>

      <VideoList page={Number(page) || 1} />
    </div>
  );
}

/** The videos the user has opened, latest first. */
async function VideoList({ page }: { page: number }) {
  const token = await getSessionToken();
  if (!token) redirect("/login");

  let history: HistoryPage;
  try {
    history = await fetchHistory(token, page);
  } catch (error) {
    if (!(error instanceof BackendError)) throw error;
    return (
      <p role="alert" className="text-error">
        {error.message}
      </p>
    );
  }

  if (history.items.length === 0 && history.page === 1) {
    return (
      <section className="rounded-card border border-border bg-white p-8 text-center text-muted">
        <p>{libraryContent.empty}</p>
        <p className="text-sm">{libraryContent.emptyHint}</p>
      </section>
    );
  }

  return (
    <>
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {history.items.map((item) => (
          <li key={item.videoId}>
            <VideoCard item={item} />
          </li>
        ))}
      </ul>
      <nav aria-label="Library pages" className="flex justify-between font-bold">
        {history.page > 1 ? (
          <Link href={`/library?page=${history.page - 1}`}>{libraryContent.previous}</Link>
        ) : (
          <span />
        )}
        {history.hasMore && (
          <Link href={`/library?page=${history.page + 1}`}>{libraryContent.next}</Link>
        )}
      </nav>
    </>
  );
}

function VideoCard({ item }: { item: HistoryItem }) {
  const details = [
    item.channelName,
    item.durationSeconds === null ? null : formatTimestamp(item.durationSeconds * 1000),
  ].filter(Boolean);

  return (
    <Link
      href={`/transcript/${encodeURIComponent(item.videoId)}`}
      className="flex h-full flex-col gap-2 rounded-card border border-border bg-white p-3 hover:bg-cream-light focus-visible:outline-2 focus-visible:outline-accent"
    >
      {item.thumbnailUrl && (
        // unoptimized: YouTube serves the image directly.
        <Image
          src={item.thumbnailUrl}
          alt=""
          width={320}
          height={180}
          unoptimized
          className="aspect-video w-full rounded-input object-cover"
        />
      )}
      <span className="line-clamp-2 font-bold">{item.title ?? libraryContent.untitled}</span>
      <span className="text-sm text-muted">{details.join(" · ")}</span>
      <span className="text-sm text-muted">
        {libraryContent.lastViewed} {formatDateTime(item.lastViewedAt)}
      </span>
    </Link>
  );
}
