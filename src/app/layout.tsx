import type { Metadata } from "next";
import { Suspense } from "react";
import { LocalizedFooter, LocalizedNavbar } from "@/components/layout/LocalizedLayoutParts";
import { SupportChatGate } from "@/components/support/SupportChatGate";
import { fontMyanmar, fontSans } from "@/lib/fonts";
import "./globals.css";

export const metadata: Metadata = {
  title: "TranscriptAI — Watch Less. Understand More.",
  description:
    "Turn long YouTube videos into readable transcripts, clear summaries, and useful insights.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${fontSans.variable} ${fontMyanmar.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col font-sans">
        {/* Suspense: the header and footer depend on the visitor's language, read at request time. */}
        <Suspense fallback={null}>
          <LocalizedNavbar />
        </Suspense>
        {children}
        <Suspense fallback={null}>
          <LocalizedFooter />
        </Suspense>
        <Suspense fallback={null}>
          <SupportChatGate />
        </Suspense>
      </body>
    </html>
  );
}
