/**
 * Green arrows fanning out from the video to the three output cards. Desktop only;
 * the viewBox height (312px) matches the card column so the arrows meet the cards.
 */
export function OutputConnectors() {
  return (
    <svg
      aria-hidden
      viewBox="0 0 56 312"
      fill="none"
      stroke="#22C55E"
      strokeWidth="3"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="hidden h-[312px] w-14 shrink-0 lg:block"
    >
      <defs>
        <marker
          id="output-arrowhead"
          viewBox="0 0 10 10"
          refX="8"
          refY="5"
          markerWidth="6"
          markerHeight="6"
          orient="auto-start-reverse"
        >
          <path d="M 0 0 L 10 5 L 0 10 z" fill="#22C55E" stroke="none" />
        </marker>
      </defs>
      <path d="M 2 156 C 22 156 26 48 48 48" markerEnd="url(#output-arrowhead)" />
      <path d="M 2 156 H 46" markerEnd="url(#output-arrowhead)" />
      <path d="M 2 156 C 22 156 26 264 48 264" markerEnd="url(#output-arrowhead)" />
    </svg>
  );
}
