import { FAQSection } from "@/app/(marketing)/components/marketing/faq-section";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "FAQ | LeetBase",
  description:
    "Frequently asked questions about LeetBase, the open-source LeetCode companion.",
};

export default function FAQPage() {
  return (
    <>
      <div className="pt-24 pb-8 text-center bg-secondary/30">
        <h1 className="font-baijamjuree text-4xl md:text-5xl font-bold tracking-tight text-foreground mb-4">
          Help Center
        </h1>
        <p className="text-muted-foreground text-lg max-w-2xl mx-auto px-4">
          Answers to common questions about syncing, security, and features.
        </p>
      </div>
      <FAQSection showAll={true} />
    </>
  );
}
