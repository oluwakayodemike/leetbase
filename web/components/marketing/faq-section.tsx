"use client";

import { motion } from "framer-motion";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import Link from "next/link";

const faqs = [
  {
    question: "Is LeetBase free to use?",
    answer:
      "Yes! LeetBase is completely free and open-source. There are no paid tiers or hidden features.",
  },
  {
    question: "Do I need a GitHub account?",
    answer:
      "Yes, to use the sync feature you need a GitHub account. However, you can use other features like video solutions without one.",
  },
  {
    question: "Is my data safe?",
    answer:
      "Absolutely. LeetBase stores your authentication tokens locally in your browser extension storage. We do not have access to your GitHub account or personal data.",
  },
  {
    question: "Does it support all programming languages?",
    answer:
      "Yes, LeetBase supports syncing solutions in any programming language supported by LeetCode.",
  },
  {
    question: "How do I report a bug?",
    answer:
      "You can open an issue on our GitHub repository. We welcome community contributions!",
  },
];

export function FAQSection({ showAll = false }: { showAll?: boolean }) {
  const displayFaqs = showAll ? faqs : faqs.slice(0, 3);

  return (
    <section className="py-20 bg-background">
      <div className="container px-4 md:px-8 mx-auto max-w-3xl">
        <div className="text-center mb-12 space-y-4">
          <h2 className="font-baijamjuree text-3xl md:text-4xl font-bold tracking-tight text-foreground">
            Frequently Asked Questions
          </h2>
          <p className="text-muted-foreground text-lg">
            Everything you need to know about LeetBase.
          </p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <Accordion type="single" collapsible className="w-full">
            {displayFaqs.map((faq, index) => (
              <AccordionItem key={index} value={`item-${index}`}>
                <AccordionTrigger className="text-left font-medium text-lg">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </motion.div>

        {!showAll && (
          <div className="mt-8 text-center">
            <Link
              href="/faq"
              className="text-primary font-medium hover:underline"
            >
              View all FAQs
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
