/** The poses of the Timo support mascot. The PNGs go in public/images/mascot/. */
export type TimoState = "idle" | "welcome" | "success" | "listening";

export const TIMO_SRC: Record<TimoState, string> = {
  idle: "/images/mascot/timo-friendly.png",
  welcome: "/images/mascot/timo-waving.png",
  success: "/images/mascot/timo-success.png",
  listening: "/images/mascot/timo-listening.png",
};

/** localStorage key: set once the first-visit greeting has played, so it never plays again. */
export const TIMO_GREETED_KEY = "transcriptai-timo-greeted";

/**
 * If a pose's image is missing, show this pose instead. Every pose falls back to
 * the smiling friendly pose; the generated avatar is used only when that also fails.
 */
export const TIMO_FALLBACK: Record<TimoState, TimoState | null> = {
  idle: null,
  welcome: "idle",
  success: "idle",
  listening: "idle",
};
