import Link from "next/link";

/** Shown in place of the result when the backend cannot return a transcript. */
export function TranscriptError({ message }: { message: string }) {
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
