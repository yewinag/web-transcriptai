import { FileText, Lightbulb, Sparkles, type LucideIcon } from "lucide-react";
import Image from "next/image";
import { Sparkle } from "@/components/ui/Sparkle";
import { OutputConnectors } from "./OutputConnectors";

interface Output {
  label: string;
  icon: LucideIcon;
  background: string;
}

/** The three product outputs shown beside the video. Illustrative, not interactive. */
const OUTPUTS: Output[] = [
  { label: "Transcript", icon: FileText, background: "bg-card-pink" },
  { label: "AI Summary", icon: Sparkles, background: "bg-mint" },
  { label: "Key Insights", icon: Lightbulb, background: "bg-card-yellow" },
];

/**
 * Right column of the hero: the video player, green arrows and three output
 * cards. Stacked on tablet and mobile (cards in a row of three); in a row on desktop.
 */
export function VideoToOutputs() {
  return (
    <div className="flex w-full flex-col items-center gap-8 lg:flex-row lg:justify-center lg:gap-2">
      <div className="relative w-full max-w-[300px] shrink-0 sm:max-w-[340px]">
        <Image
          src="/illustrations/hero-video.svg"
          alt=""
          width={320}
          height={300}
          priority
          className="float-slow h-auto w-full"
        />
        <Sparkle className="absolute top-0 right-0 size-6" />
      </div>

      <OutputConnectors />

      <ul className="grid w-full max-w-[460px] grid-cols-3 gap-3 lg:flex lg:w-[200px] lg:max-w-none lg:flex-col">
        {OUTPUTS.map((output, index) => {
          const Icon = output.icon;
          return (
            <li
              key={output.label}
              className={`hero-rise flex flex-col items-center gap-2 rounded-card p-3 text-center shadow-sm lg:h-24 lg:flex-row lg:gap-3 lg:px-4 lg:py-0 lg:text-left ${output.background}`}
              style={{ animationDelay: `${0.15 + index * 0.12}s` }}
            >
              <span className="grid size-9 shrink-0 place-items-center rounded-full bg-white/70">
                <Icon aria-hidden className="size-4 text-navy" />
              </span>
              <span className="text-sm font-bold text-navy sm:text-base">{output.label}</span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
