import type { Metadata } from "next";

import { FAQSection } from "@/app/(marketing)/components/marketing/faq-section";

export const metadata: Metadata = {
  title: "FAQ | LeetBase",
  description:
    "Frequently asked questions about LeetBase, the open-source LeetCode companion.",
};

export default function FAQPage() {
  return (
    <>
      <FAQSection />
    </>
  );
}
