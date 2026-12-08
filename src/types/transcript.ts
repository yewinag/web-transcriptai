/**
 * Types for the transcript response of the backend `GET /videos/transcript` route
 * (nodejs-service). Mirrors the backend's `Transcript` type.
 */

export interface TranscriptSegment {
  startMs: number;
  endMs: number;
  text: string;
}

export interface TranscriptResponse {
  videoId: string;
  url: string;
  title: string | null;
  channelName: string | null;
  durationSeconds: number | null;
  thumbnailUrl: string | null;
  language: string;
  languageCode: string;
  captionType: "manual" | "automatic";
  source: "database" | "youtube";
  segments: TranscriptSegment[];
}
