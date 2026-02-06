"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { NotYCBadge } from "@/components/marketing/not-yc-badge";
import { Github, Chrome, Zap } from "lucide-react";
import Link from "next/link";

export function Hero() {
  return (
    <section className="relative overflow-hidden pt-16 md:pt-24 lg:pt-32 pb-16">
      <div className="container px-4 md:px-8 mx-auto max-w-screen-xl relative z-10">
        <div className="flex flex-col items-center text-center space-y-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.5 }}
          >
            <NotYCBadge />
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-semibold tracking-tight text-foreground max-w-4xl"
          >
            Master LeetCode with{" "}
            <span className="text-primary relative inline-block">
              LeetBase
              <svg
                className="absolute w-full h-3 -bottom-1 left-0 text-primary/20 -z-10"
                viewBox="0 0 100 10"
                preserveAspectRatio="none"
              >
                <path
                  d="M0 5 Q 50 10 100 5"
                  stroke="currentColor"
                  strokeWidth="8"
                  fill="none"
                />
              </svg>
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-base sm:text-lg md:text-xl text-muted-foreground max-w-2xl font-sans"
          >
            The ultimate companion for competitive programming. Automatically
            sync solutions to GitHub, watch helper videos, and analyze your
            progress without leaving the page.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto"
          >
            {/* Mobile: Buttons extend to end of screen (w-full) */}
            <Link
              href="https://chrome.google.com/webstore"
              target="_blank"
              className="w-full sm:w-auto"
            >
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="w-full"
              >
                <Button
                  size="lg"
                  className="h-12 px-8 text-base gap-2 w-full cursor-pointer shadow-lg hover:shadow-xl transition-all font-bold"
                >
                  <Chrome className="w-5 h-5" />
                  Add to Chrome
                </Button>
              </motion.div>
            </Link>
            <Link
              href="https://github.com/test/leetbase"
              target="_blank"
              className="w-full sm:w-auto"
            >
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="w-full"
              >
                <Button
                  variant="outline"
                  size="lg"
                  className="h-12 px-8 text-base gap-2 w-full cursor-pointer border-2 hover:bg-muted font-bold"
                >
                  <Github className="w-5 h-5" />
                  View Source
                </Button>
              </motion.div>
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 40 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{
              duration: 0.8,
              delay: 0.4,
              type: "spring",
              bounce: 0.2,
            }}
            className="w-full max-w-6xl mt-12 md:mt-16 p-2 rounded-xl bg-white border border-border/50 shadow-2xl ring-1 ring-black/5"
          >
            <div className="w-full aspect-[16/9] bg-background rounded-lg overflow-hidden relative group border border-border/50">
              <div className="absolute inset-0 flex items-center justify-center bg-muted/20">
                <span className="text-muted-foreground font-medium">
                  Extension Screenshot / Demo Here
                </span>
              </div>
              {/* 
                   Replace with actual image:
                   <Image src="/demo.png" alt="LeetBase Demo" fill className="object-cover" /> 
                */}
            </div>
          </motion.div>
        </div>
      </div>

      {/* Background decoration */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10 pointer-events-none">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[500px] bg-primary/5 rounded-full blur-3xl opacity-50" />
      </div>
    </section>
  );
}
