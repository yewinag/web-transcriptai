import { Suspense } from "react";
import { AiFeaturesSection } from "@/components/home/AiFeaturesSection";
import { FaqSection } from "@/components/home/FaqSection";
import { HeroSection } from "@/components/home/HeroSection";
import { HowItWorksSection } from "@/components/home/HowItWorksSection";
import { UseCasesSection } from "@/components/home/UseCasesSection";
import { homepageByLocale } from "@/data/i18n";
import { getLocale } from "@/lib/locale-server";

export default function Home() {
  // Suspense: the homepage text depends on the visitor's language, read at request time.
  return (
    <Suspense fallback={<main className="flex-1" />}>
      <HomeContent />
    </Suspense>
  );
}

async function HomeContent() {
  const locale = await getLocale();
  const { hero, features, howItWorks, useCases, aiFeatures, faqTitle, faqSubtitle, faq } =
    homepageByLocale[locale];

  return (
    <main className="flex-1">
      <HeroSection content={hero} features={features} />
      <div className="mx-auto flex w-full max-w-reading flex-col gap-12 px-4 py-12 sm:px-5 sm:py-16">
        <HowItWorksSection content={howItWorks} />
        <UseCasesSection useCases={useCases} />
        <AiFeaturesSection content={aiFeatures} />
        <FaqSection title={faqTitle} subtitle={faqSubtitle} items={faq} />
      </div>
    </main>
  );
}
