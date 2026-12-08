import { ChevronDown } from "lucide-react";
import Image from "next/image";
import { BrushHeading } from "@/components/ui/BrushHeading";
import { Sparkle } from "@/components/ui/Sparkle";
import type { FaqItem } from "@/types/homepage";

interface FaqSectionProps {
  title: string;
  subtitle: string;
  items: FaqItem[];
}

/**
 * FAQ accordion: a mint brush-stroke heading with the illustration beside it on
 * desktop, then a full-width list of questions with green chevrons. The open
 * question gets a soft mint background.
 *
 * Each item is a native <details>/<summary>: keyboard-operable (Tab, Enter,
 * Space), exposes its expanded state to assistive technology, works without
 * JavaScript and opens automatically for find-in-page. The height transition
 * uses ::details-content where the browser supports it and is skipped for
 * users who prefer reduced motion.
 */
export function FaqSection({ title, subtitle, items }: FaqSectionProps) {
  return (
    <section id="faq" aria-labelledby="faq-title" className="reveal flex flex-col gap-8">
      <div className="grid items-center gap-6 md:grid-cols-[1fr_minmax(0,240px)] md:gap-10">
        <div className="order-1 flex flex-col gap-4">
          <div>
            <BrushHeading tone="mint" id="faq-title">
              {title}
            </BrushHeading>
          </div>
          <p className="leading-relaxed text-subtle">{subtitle}</p>
        </div>
        <div className="relative order-2 mx-auto w-40 sm:w-52 md:w-full">
          <Image
            src="/illustrations/faq.svg"
            alt=""
            width={240}
            height={200}
            className="float-slow h-auto w-full"
          />
          <Sparkle className="absolute top-0 right-2 size-5" />
        </div>
      </div>

      <div className="border-t border-border">
        {items.map((item) => (
          <details
            key={item.question}
            className="group border-b border-border [interpolate-size:allow-keywords] details-content:h-0 details-content:overflow-clip details-content:transition-[height,content-visibility] details-content:transition-discrete details-content:duration-200 open:details-content:h-auto motion-reduce:details-content:transition-none"
          >
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 rounded-input px-3 py-4 font-bold text-navy transition-colors hover:bg-black/[0.03] group-open:bg-mint group-open:hover:bg-mint focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-strong [&::-webkit-details-marker]:hidden">
              <span>{item.question}</span>
              <ChevronDown
                aria-hidden
                className="size-5 shrink-0 text-brand-strong transition-transform duration-200 group-open:rotate-180 motion-reduce:transition-none"
              />
            </summary>
            <p className="px-3 pt-1 pb-4 pr-12 leading-relaxed text-foreground/80">{item.answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
