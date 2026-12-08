/**
 * Speaker turns: consecutive segments from the same speaker, shown as one block.
 * Speakers are numbered 1, 2, 3 ... in the order they first talk. Pure functions,
 * no speaker data comes from the backend yet.
 */

export interface SpeakerSegment {
  speaker: number;
  startMs: number;
  endMs: number;
  text: string;
}

export interface SpeakerTurn {
  speaker: number;
  startMs: number;
  endMs: number;
  texts: string[];
}

export function speakerLabel(speaker: number): string {
  return `Speaker ${speaker}`;
}

/** Merges each run of consecutive segments from one speaker into a single turn. */
export function groupTurns(segments: SpeakerSegment[]): SpeakerTurn[] {
  const turns: SpeakerTurn[] = [];
  for (const segment of segments) {
    const last = turns.at(-1);
    if (last && last.speaker === segment.speaker) {
      last.endMs = segment.endMs;
      last.texts.push(segment.text);
    } else {
      turns.push({
        speaker: segment.speaker,
        startMs: segment.startMs,
        endMs: segment.endMs,
        texts: [segment.text],
      });
    }
  }
  return turns;
}
