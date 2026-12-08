import type { TranscriptResponse } from "@/types/transcript";
import { AiStudioPanel } from "./AiStudioPanel";
import { TranscriptLanguageProvider } from "./TranscriptLanguage";
import { TranscriptPanel } from "./TranscriptPanel";
import { VideoActions } from "./VideoActions";

interface TranscriptWorkspaceProps {
  transcript: TranscriptResponse;
}

/**
 * Result workspace below the URL bar (DESIGN.md result page §B–D): centered
 * title and channel row, then a two-column grid with the transcript card on the
 * left and the AI studio card on the right.
 */
export function TranscriptWorkspace({ transcript }: TranscriptWorkspaceProps) {
  const title = transcript.title ? `Transcript of ${transcript.title}` : "Transcript";

  return (
    <div className="mx-auto flex w-full max-w-workspace flex-col gap-8 px-6 pb-16 pt-8">
      <header className="flex flex-col items-center gap-3 text-center">
        <h1 className="text-2xl font-bold tracking-tight">{title}</h1>
        {transcript.channelName && (
          <p className="text-sm text-muted">Author: {transcript.channelName}</p>
        )}
        <VideoActions videoId={transcript.videoId} />
      </header>

      <TranscriptLanguageProvider videoId={transcript.videoId} segments={transcript.segments}>
        <div className="grid gap-5 md:grid-cols-2">
          <TranscriptPanel videoId={transcript.videoId} />
          <AiStudioPanel />
        </div>
      </TranscriptLanguageProvider>
    </div>
  );
}
