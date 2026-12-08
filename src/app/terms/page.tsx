import type { Metadata } from "next";
import { ScrollText } from "lucide-react";
import { LegalDocument } from "@/components/legal/LegalDocument";
import { loadLegalSource } from "@/lib/legal-content";

export const metadata: Metadata = {
  title: "Terms of Service — TranscriptAI",
};

export default async function TermsPage() {
  const source = await loadLegalSource("terms-of-service.md");
  return <LegalDocument icon={ScrollText} title="Terms of Service" source={source} />;
}
