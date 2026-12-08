/** Types for the backend `GET /videos/history` route. */

export interface HistoryItem {
  videoId: string;
  title: string | null;
  channelName: string | null;
  durationSeconds: number | null;
  thumbnailUrl: string | null;
  lastViewedAt: string;
}

export interface HistoryPage {
  items: HistoryItem[];
  page: number;
  hasMore: boolean;
}
