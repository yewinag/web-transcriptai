"use client";

import { Bell, Share2, ThumbsUp } from "lucide-react";
import { useState } from "react";
import { copyToClipboard } from "@/lib/clipboard";

interface VideoActionsProps {
  videoId: string;
}

/**
 * Like / Subscribe / Share row under the video title (DESIGN.md result page §B).
 * Like and Subscribe need YouTube sign-in, so they are disabled. Share copies the
 * video link.
 */
export function VideoActions({ videoId }: VideoActionsProps) {
  const [shareState, setShareState] = useState<"idle" | "copied" | "failed">("idle");

  const handleShare = async () => {
    const copied = await copyToClipboard(
      `https://www.youtube.com/watch?v=${encodeURIComponent(videoId)}`,
    );
    setShareState(copied ? "copied" : "failed");
    setTimeout(() => setShareState("idle"), 2000);
  };

  const shareLabel =
    shareState === "copied" ? "Link copied" : shareState === "failed" ? "Copy failed" : "Share";

  return (
    <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-sm text-muted">
      <button type="button" disabled className="flex items-center gap-1.5 disabled:cursor-not-allowed disabled:opacity-50">
        <ThumbsUp aria-hidden className="size-4" />
        Like
      </button>
      <button type="button" disabled className="flex items-center gap-1.5 disabled:cursor-not-allowed disabled:opacity-50">
        <Bell aria-hidden className="size-4" />
        Subscribe
      </button>
      <button type="button" onClick={handleShare} className="flex items-center gap-1.5 hover:text-foreground">
        <Share2 aria-hidden className="size-4" />
        {shareLabel}
      </button>
    </div>
  );
}
