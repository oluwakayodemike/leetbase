"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Github, Menu, X, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion, AnimatePresence } from "framer-motion";

export function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 max-w-screen-xl items-center justify-between px-4 md:px-8 mx-auto">
        <div className="flex items-center gap-2">
          <Link href="/" className="flex items-center gap-2">
            <Image src="/logo.svg" alt="LeetBase Logo" width={32} height={32} />
            <span className="font-baijamjuree text-xl font-bold tracking-tight text-foreground">
              LeetBase
            </span>
          </Link>
        </div>

        <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-muted-foreground">
          <Link
            href="/#features"
            className="hover:text-foreground transition-colors"
          >
            Features
          </Link>
          <Link href="/faq" className="hover:text-foreground transition-colors">
            FAQ
          </Link>
        </nav>

        <div className="hidden md:flex items-center gap-4">
          <Link
            href="https://github.com/test/leetbase"
            target="_blank"
          >
            <Button variant="outline" size="sm" className="gap-2 cursor-pointer">
              <Star className="h-4 w-4" />
              <span>Star on GitHub</span>
            </Button>
          </Link>
          <Link href="https://chrome.google.com/webstore" target="_blank">
            <Button className="cursor-pointer">Download Extension</Button>
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button
          className="md:hidden p-2 text-foreground cursor-pointer"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden border-b border-border bg-background overflow-hidden absolute top-16 left-0 right-0 z-50 shadow-lg"
          >
            <div className="container px-4 py-8 flex flex-col gap-6 bg-background">
              <nav className="flex flex-col gap-4 text-lg font-medium">
                <Link
                  href="/#features"
                  className="hover:text-primary transition-colors"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  Features
                </Link>
                <Link
                  href="/faq"
                  className="hover:text-primary transition-colors"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  FAQ
                </Link>
              </nav>
              <div className="flex flex-col gap-3">
                 <Link href="https://github.com/test/leetbase" target="_blank" onClick={() => setIsMobileMenuOpen(false)}>
                  <Button variant="outline" className="w-full justify-start gap-2 cursor-pointer">
                    <Star className="h-4 w-4" />
                    Star on GitHub
                  </Button>
                 </Link>
                 <Link href="https://chrome.google.com/webstore" target="_blank" onClick={() => setIsMobileMenuOpen(false)}>
                  <Button className="w-full cursor-pointer">Download Extension</Button>
                 </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
