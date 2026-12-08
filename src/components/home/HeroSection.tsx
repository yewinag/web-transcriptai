import type { ReactNode } from "react";
import { BrushHighlight } from "@/components/ui/BrushHeading";
import type { FeatureItem, HeroContent } from "@/types/homepage";
import { FeatureHighlights } from "./FeatureHighlights";
import { UrlInput } from "./UrlInput";
import { VideoToOutputs } from "./VideoToOutputs";

/** Words in the hero title that get the mint brush highlight. Other languages show plain text. */
const HIGHLIGHT_PHRASE = "AI Summary";

function highlightTitle(title: string): ReactNode {
  const start = title.indexOf(HIGHLIGHT_PHRASE);
  if (start < 0) return title;
  return (
    <>
      {title.slice(0, start)}
      <BrushHighlight tone="green">{HIGHLIGHT_PHRASE}</BrushHighlight>
      {title.slice(start + HIGHLIGHT_PHRASE.length)}
    </>
  );
}

interface HeroSectionProps {
  content: HeroContent;
  features: FeatureItem[];
}

/**
 * Hero V2 (white background): label, heading, description and URL input on the
 * left; the video-to-outputs illustration on the right. Stacks on smaller screens
 * with the headline first and the illustration below the URL input.
 */
export function HeroSection({ content, features }: HeroSectionProps) {
  return (
    <section aria-labelledby="hero-title" className="bg-white text-navy">
      <div className="mx-auto grid max-w-workspace items-center gap-12 px-4 py-12 sm:px-6 sm:py-16 lg:grid-cols-[minmax(0,1fr)_auto] lg:gap-10 lg:py-20">
        <div className="flex flex-col items-center gap-6 text-center lg:items-start lg:text-left">
          <p className="rounded-pill bg-mint px-4 py-1 text-sm font-semibold text-brand-strong">
            {content.eyebrow}
          </p>
          <h1
            id="hero-title"
            className="max-w-xl text-4xl leading-tight font-extrabold tracking-tight sm:text-5xl lg:text-6xl"
          >
            {highlightTitle(content.title)}
          </h1>
          <p className="max-w-xl text-lg leading-relaxed text-subtle">{content.subtitle}</p>
          <UrlInput variant="hero" placeholder={content.inputPlaceholder} buttonLabel={content.buttonLabel} />
          <p className="text-sm text-subtle">{content.supportingText}</p>
        </div>

        <VideoToOutputs />
      </div>

      <div className="mx-auto flex justify-center px-4 pb-16 sm:px-6">
        <FeatureHighlights features={features} />
      </div>
    </section>
  );
}
