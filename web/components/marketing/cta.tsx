"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { Chrome } from "lucide-react";

export function CTA() {
  return (
    <section className="py-20 md:py-32 border-t border-border/40">
      <div className="container px-4 md:px-8 mx-auto max-w-4xl text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="space-y-8"
        >
          <h2 className="font-baijamjuree text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight text-foreground">
            Ready to upgrade your LeetCode workflow?
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Join thousands of developers using LeetBase to sync, track, and
            master algorithms. Open source and free forever.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="https://chrome.google.com/webstore" target="_blank">
              <Button size="lg" className="h-14 px-8 text-lg gap-2">
                <Chrome className="w-6 h-6" />
                Add to Chrome - It's Free
              </Button>
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
