import { BookOpen, Link2, Sparkles, type LucideIcon } from "lucide-react";
import Image from "next/image";
import { BRUSH_FILL, BrushHeading } from "@/components/ui/BrushHeading";
import { Sparkle } from "@/components/ui/Sparkle";
import type { HowItWorksContent } from "@/types/homepage";

/** Icon for each step, in the order of the content file. */
const STEP_ICONS: LucideIcon[] = [Link2, BookOpen, Sparkles];

/** Colored step indicator fills, matching the approved pastel palette. */
const STEP_FILLS = [BRUSH_FILL.pink, BRUSH_FILL.purple, BRUSH_FILL.green];

interface HowItWorksSectionProps {
  content: HowItWorksContent;
}

/** Three-step workflow with a larger illustration on the right on desktop. */
export function HowItWorksSection({ content }: HowItWorksSectionProps) {
  return (
    <section
      id="how-it-works"
      aria-labelledby="how-it-works-title"
      className="reveal grid items-center gap-10 md:grid-cols-2"
    >
      <div className="flex flex-col gap-5">
        <div>
          <BrushHeading tone="pink" id="how-it-works-title">
            {content.title}
          </BrushHeading>
        </div>
        <p className="leading-relaxed text-muted">{content.subtitle}</p>
        {/* role="list" keeps list semantics in Safari/VoiceOver when markers are removed. */}
        <ol role="list" className="flex flex-col gap-5">
          {content.steps.map((step, index) => {
            const Icon = STEP_ICONS[index] ?? Sparkles;
            return (
              <li key={step.number} className="flex items-start gap-4">
                <span
                  aria-hidden
                  className="grid size-11 shrink-0 place-items-center rounded-full border-2 border-foreground/80"
                  style={{ backgroundColor: STEP_FILLS[index % STEP_FILLS.length] }}
                >
                  <Icon className="size-5" />
                </span>
                <div>
                  <h3 className="font-bold">
                    <span className="mr-1.5 text-muted">{step.number}.</span>
                    {step.title}
                  </h3>
                  <p className="leading-relaxed">{step.description}</p>
                </div>
              </li>
            );
          })}
        </ol>
      </div>

      <div className="relative mx-auto w-full max-w-[220px] sm:max-w-xs md:max-w-none">
        <span
          aria-hidden
          className="absolute inset-6 rounded-full"
          style={{ backgroundColor: BRUSH_FILL.pink }}
        />
        <Image
          src="/illustrations/youtube-ai.svg"
          alt=""
          width={320}
          height={240}
          className="float-slow relative h-auto w-full"
        />
        <Sparkle className="absolute top-2 left-2 size-6" />
      </div>
    </section>
  );
}
