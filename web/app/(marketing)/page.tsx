import { CTA } from "@/app/(marketing)/components/marketing/cta";
import { Hero } from "@/app/(marketing)/components/marketing/hero";
import { Features } from "@/app/(marketing)/components/marketing/features";
import { FAQSection } from "@/app/(marketing)/components/marketing/faq-section";

export default function Home() {
  return (
    <>
      <Hero />
      <Features />
      <FAQSection />
      <CTA />
    </>
  );
}
