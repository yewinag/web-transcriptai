"use client";

import Avatar from "boring-avatars";
import Image from "next/image";
import { useState } from "react";
import { AVATAR_COLORS } from "@/lib/avatar";
import { TIMO_FALLBACK, TIMO_SRC, type TimoState } from "@/lib/mascot";
import { SUPPORT_AGENT_NAME } from "@/lib/support";

interface TimoMascotProps {
  state?: TimoState;
  /** Intrinsic size in px. The CSS class can scale the display size. */
  size?: number;
  className?: string;
  /** Alt text. Pass "" when a parent button already has an accessible name. */
  alt?: string;
}

/** The pose to show: the requested one, or the nearest fallback whose image has not failed. */
function resolvePose(state: TimoState, failed: TimoState[]): TimoState | null {
  let pose: TimoState | null = state;
  while (pose && failed.includes(pose)) pose = TIMO_FALLBACK[pose];
  return pose;
}

/**
 * Timo, the support mascot, in one of four poses. A missing pose falls back to the
 * friendly smiling pose, and only then to the generated avatar.
 */
export function TimoMascot({
  state = "idle",
  size = 64,
  className = "",
  alt = `${SUPPORT_AGENT_NAME}, TranscriptAI customer support`,
}: TimoMascotProps) {
  const [failed, setFailed] = useState<TimoState[]>([]);
  const pose = resolvePose(state, failed);

  if (pose === null) {
    return (
      <span className={`grid place-items-center rounded-full ${className}`}>
        <Avatar name={SUPPORT_AGENT_NAME} colors={AVATAR_COLORS} variant="beam" size={size} />
      </span>
    );
  }

  return (
    <Image
      key={pose}
      src={TIMO_SRC[pose]}
      alt={alt}
      width={size}
      height={size}
      className={`timo-pose timo-${pose} h-auto w-auto select-none ${className}`}
      onError={() => setFailed((previous) => [...previous, pose])}
    />
  );
}
