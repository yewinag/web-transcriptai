interface SparkleProps {
  className?: string;
  color?: string;
}

/** Small four-point star that twinkles (animation in globals.css, `.sparkle`). Decorative. */
export function Sparkle({ className = "", color = "#FDE68A" }: SparkleProps) {
  return (
    <svg aria-hidden viewBox="0 0 24 24" className={`sparkle size-5 ${className}`}>
      <path
        d="M12 1 L14.5 9.5 L23 12 L14.5 14.5 L12 23 L9.5 14.5 L1 12 L9.5 9.5 Z"
        fill={color}
        stroke="#1F2937"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
    </svg>
  );
}
