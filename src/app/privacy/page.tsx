import type { Metadata } from "next";
import { ShieldCheck } from "lucide-react";
import { LegalDocument } from "@/components/legal/LegalDocument";
import { loadLegalSource } from "@/lib/legal-content";

export const metadata: Metadata = {
  title: "Privacy Policy — TranscriptAI",
};

export default async function PrivacyPage() {
  const source = await loadLegalSource("privacy-policy.md");
  return <LegalDocument icon={ShieldCheck} title="Privacy Policy" source={source} />;
}
