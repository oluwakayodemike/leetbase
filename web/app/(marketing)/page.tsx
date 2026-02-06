import { Hero } from "@/components/marketing/hero";
import { Features } from "@/components/marketing/features";
import { FAQSection } from "@/components/marketing/faq-section";
import { CTA } from "@/components/marketing/cta";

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
