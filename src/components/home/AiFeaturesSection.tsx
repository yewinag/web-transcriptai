import Image from "next/image";
import { BrushHeading } from "@/components/ui/BrushHeading";
import { Sparkle } from "@/components/ui/Sparkle";
import type { AiFeaturesContent } from "@/types/homepage";

interface AiFeaturesSectionProps {
  content: AiFeaturesContent;
}

/**
 * "More Than Just a Transcript": a yellow brush-stroke heading, the four benefits
 * as a plain bulleted list (no cards), and the one-transcript-to-four-outputs
 * illustration on the right on desktop.
 */
export function AiFeaturesSection({ content }: AiFeaturesSectionProps) {
  return (
    <section
      id="ai-features"
      aria-labelledby="ai-features-title"
      className="reveal grid items-center gap-10 md:grid-cols-2"
    >
      <div className="flex flex-col gap-5">
        <div>
          <BrushHeading tone="yellow" id="ai-features-title">
            {content.title}
          </BrushHeading>
        </div>
        <p className="leading-relaxed text-subtle">{content.subtitle}</p>
        <ul className="list-disc space-y-3 pl-6 marker:text-accent">
          {content.items.map((item) => (
            <li key={item.id} className="leading-relaxed text-navy">
              <strong className="font-bold">{item.title}</strong>: {item.description}
            </li>
          ))}
        </ul>
      </div>

      <div className="relative mx-auto w-full max-w-sm md:max-w-none">
        <Image
          src="/illustrations/transcript-outputs.svg"
          alt=""
          width={320}
          height={280}
          className="float-slow h-auto w-full"
        />
        <Sparkle className="absolute top-0 left-0 size-5" />
      </div>
    </section>
  );
}
