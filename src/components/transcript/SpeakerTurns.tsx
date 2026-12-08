import { SpeakerAvatar } from "@/components/ui/SpeakerAvatar";
import { formatTimestamp } from "@/lib/format";
import { type SpeakerTurn, speakerLabel } from "@/lib/speakers";

/** The transcript as speaker turns: avatar, speaker label and start time, then the text. */
export function SpeakerTurns({ turns }: { turns: SpeakerTurn[] }) {
  return (
    <ol className="flex flex-col gap-5">
      {turns.map((turn, index) => (
        <li key={`${turn.startMs}-${index}`} className="flex gap-3">
          <SpeakerAvatar speaker={turn.speaker} />
          <div className="flex min-w-0 flex-col gap-1">
            <p className="flex flex-wrap items-center gap-2 text-sm">
              <span className="font-bold">{speakerLabel(turn.speaker)}</span>
              <span className="font-mono text-muted">{formatTimestamp(turn.startMs)}</span>
            </p>
            <p className="text-[15px] leading-[1.6] text-foreground">{turn.texts.join(" ")}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}
