import Avatar from "boring-avatars";
import { AVATAR_COLORS } from "@/lib/avatar";
import { speakerLabel } from "@/lib/speakers";

/** A default avatar for a speaker. The seed is the speaker's label, so the same speaker always gets the same picture. */
export function SpeakerAvatar({ speaker, size = 40 }: { speaker: number; size?: number }) {
  const label = speakerLabel(speaker);
  return (
    <span role="img" aria-label={label} className="inline-block shrink-0 rounded-full">
      <Avatar name={label} colors={AVATAR_COLORS} variant="beam" size={size} />
    </span>
  );
}
