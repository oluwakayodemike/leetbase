"use client";

import React from "react";
import { motion } from "framer-motion";

import {
  Accordion,
  AccordionItem,
  AccordionContent,
  AccordionTrigger,
} from "@/app/components/ui/accordion";

type FaqType = {
  question: string;
  answer: React.ReactNode;
};

const faqs: FaqType[] = [
  {
    question: "How does LeetBase work?",
    answer: (
      <span>
        You can read the full story of how LeetBase was built and how it works
        in my{" "}
        <a
          href="https://devblog.adedoyin.dev/how-i-built-leetbase-sync-your-leetcode-submissions-to-github-and-watch-video-solutions"
          target="_blank"
          rel="noopener noreferrer"
          className="underline"
        >
          article here
        </a>
        .
      </span>
    ),
  },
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
  {
    question: "What makes LeetBase different from other LeetCode tools?",
    answer:
      "LeetBase is a modern, reliable alternative to outdated extensions. With a clean UI and intuitive UX, it seamlessly syncs all your LeetCode submissions to GitHub.",
  },
];

export function FAQSection() {
  return (
    <section className="py-20 bg-background">
      <div className="container px-4 md:px-8 mx-auto max-w-3xl">
        <div className="text-center mb-12 space-y-4">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-foreground">
            Frequently Asked Questions
          </h2>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <Accordion type="single" collapsible className="w-full">
            {faqs.map((faq, index) => (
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
      </div>
    </section>
  );
}
