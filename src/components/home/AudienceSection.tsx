import Image from "next/image";
import { BRUSH_FILL, BrushHeading, type BrushTone } from "@/components/ui/BrushHeading";
import { Sparkle } from "@/components/ui/Sparkle";
import type { UseCase } from "@/types/homepage";

interface AudienceSectionProps {
  useCase: UseCase;
  tone: BrushTone;
  illustration: string;
}

/**
 * One audience block: brush heading, description and bullets, with a floating
 * illustration. On desktop the illustration sits on the right; on mobile it is
 * small and above the text so it never pushes the text down the page.
 */
export function AudienceSection({ useCase, tone, illustration }: AudienceSectionProps) {
  const headingId = `use-case-${useCase.id}`;

  return (
    <section
      aria-labelledby={headingId}
      className="reveal grid items-center gap-6 md:grid-cols-[1fr_minmax(0,220px)] md:gap-10"
    >
      <div className="order-2 flex flex-col gap-4 md:order-1">
        <div>
          <BrushHeading tone={tone} id={headingId}>
            {useCase.title}
          </BrushHeading>
        </div>
        <p className="leading-relaxed">{useCase.description}</p>
        <ul className="list-disc space-y-1.5 pl-6 marker:text-accent">
          {useCase.examples.map((example) => (
            <li key={example}>{example}</li>
          ))}
        </ul>
      </div>

      <div className="relative order-1 mx-auto w-36 md:order-2 md:w-full">
        <span
          aria-hidden
          className="absolute inset-4 rounded-full"
          style={{ backgroundColor: BRUSH_FILL[tone] }}
        />
        <Image
          src={illustration}
          alt=""
          width={240}
          height={200}
          className="float-slow relative h-auto w-full"
        />
        <Sparkle className="absolute -top-1 -right-1" />
      </div>
    </section>
  );
}
