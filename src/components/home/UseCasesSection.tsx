import type { BrushTone } from "@/components/ui/BrushHeading";
import type { UseCase } from "@/types/homepage";
import { AudienceSection } from "./AudienceSection";

/** Brush colour and illustration for each audience, in the order of the content file. */
const AUDIENCE_ART: { tone: BrushTone; illustration: string }[] = [
  { tone: "purple", illustration: "/illustrations/students.svg" },
  { tone: "mint", illustration: "/illustrations/developers.svg" },
  { tone: "coral", illustration: "/illustrations/creators.svg" },
  { tone: "green", illustration: "/illustrations/professionals.svg" },
];

interface UseCasesSectionProps {
  useCases: UseCase[];
}

/** Audience blocks with brush headings and illustrations (approved homepage direction). */
export function UseCasesSection({ useCases }: UseCasesSectionProps) {
  return (
    <div className="flex flex-col gap-16">
      {useCases.map((useCase, index) => {
        const art = AUDIENCE_ART[index % AUDIENCE_ART.length];
        return (
          <AudienceSection
            key={useCase.id}
            useCase={useCase}
            tone={art.tone}
            illustration={art.illustration}
          />
        );
      })}
    </div>
  );
}
