import type { Metadata } from "next";
import { Mail } from "lucide-react";
import { PageHeader } from "@/components/ui/PageHeader";
import { contactEmail } from "@/data/contact";
import { FeedbackDialog } from "@/components/feedback/FeedbackDialog";

export const metadata: Metadata = {
  title: "Contact Us — TranscriptAI",
};

export default function ContactPage() {
  return (
    <main className="flex-1 px-4 py-10 sm:px-6">
      <div className="mx-auto flex w-full max-w-reading flex-col gap-6">
        <PageHeader
          icon={Mail}
          title="Contact Us"
          description="Questions, feedback or problems with TranscriptAI."
        />
        <section className="rounded-card border border-border bg-white p-6 text-base leading-relaxed">
          {contactEmail ? (
            <p>
              Email us at{" "}
              <a href={`mailto:${contactEmail}`} className="underline underline-offset-4">
                {contactEmail}
              </a>{" "}
              and we&apos;ll get back to you as soon as we can.
            </p>
          ) : (
            <p className="text-muted">Contact details are not published yet.</p>
          )}

          <div className="mt-6 flex flex-col gap-2 border-t border-border pt-6">
            <p className="text-sm text-muted">Tell us what works and what does not.</p>
            <div>
              <FeedbackDialog page="contact" />
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
