import { Brain, FileText, Lightbulb, NotebookPen, type LucideIcon } from "lucide-react";
import type { FeatureIconName, FeatureItem } from "@/types/homepage";

const featureIcons: Record<FeatureIconName, LucideIcon> = {
  "file-text": FileText,
  brain: Brain,
  lightbulb: Lightbulb,
  "notebook-pen": NotebookPen,
};

interface FeatureHighlightsProps {
  features: FeatureItem[];
}

/** Icon + text highlights row under the hero input (DESIGN.md §2.B). */
export function FeatureHighlights({ features }: FeatureHighlightsProps) {
  return (
    <ul
      id="features"
      className="grid w-full max-w-5xl grid-cols-2 gap-x-4 gap-y-6 lg:grid-cols-4"
    >
      {features.map((feature) => {
        const Icon = featureIcons[feature.icon];
        return (
          <li key={feature.id} className="flex flex-col items-center gap-2 text-center">
            <span className="flex size-11 items-center justify-center rounded-full bg-mint">
              <Icon aria-hidden className="size-5" />
            </span>
            <h2 className="font-bold">{feature.title}</h2>
            <p className="text-sm leading-relaxed text-foreground/75">{feature.description}</p>
          </li>
        );
      })}
    </ul>
  );
}
