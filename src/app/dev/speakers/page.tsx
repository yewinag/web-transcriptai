import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SpeakerTurns } from "@/components/transcript/SpeakerTurns";
import { groupTurns, type SpeakerSegment } from "@/lib/speakers";

export const metadata: Metadata = {
  title: "Speaker preview — TranscriptAI",
};

/** Invented sample lines for layout review. Not a real transcript. */
const SAMPLE: SpeakerSegment[] = [
  { speaker: 1, startMs: 0, endMs: 4000, text: "Welcome back to the show." },
  { speaker: 1, startMs: 4000, endMs: 9000, text: "Today we are talking about remote work." },
  { speaker: 2, startMs: 9000, endMs: 14000, text: "Thanks for having me. I think it changes how teams meet." },
  { speaker: 3, startMs: 14000, endMs: 19000, text: "I agree, but async notes need clear owners." },
  { speaker: 2, startMs: 19000, endMs: 24000, text: "Right, and short written updates help a lot." },
  { speaker: 1, startMs: 24000, endMs: 28000, text: "Let's pick one example from last quarter." },
];

/** Development-only preview: returns 404 in production builds. */
export default function SpeakerPreviewPage() {
  if (process.env.NODE_ENV === "production") notFound();

  return (
    <main className="mx-auto w-full max-w-reading px-6 py-12">
      <h1 className="text-2xl font-bold">Speaker layout preview</h1>
      <p className="mt-2 text-sm text-muted">
        Development only. The sample lines are invented, not a real transcript.
      </p>
      <div className="mt-8">
        <SpeakerTurns turns={groupTurns(SAMPLE)} />
      </div>
    </main>
  );
}
