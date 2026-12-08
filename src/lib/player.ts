/** Controls the embedded YouTube player on the result page (needs `enablejsapi=1`). */

export const PLAYER_ID = "youtube-player";

function postPlayerCommand(func: string, args: unknown[] = []) {
  const iframe = document.getElementById(PLAYER_ID) as HTMLIFrameElement | null;
  iframe?.contentWindow?.postMessage(JSON.stringify({ event: "command", func, args }), "*");
}

export function seekPlayer(startMs: number) {
  postPlayerCommand("seekTo", [startMs / 1000, true]);
  postPlayerCommand("playVideo");
}
