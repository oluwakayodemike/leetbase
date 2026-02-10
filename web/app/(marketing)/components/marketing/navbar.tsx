"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { Menu, X, Chrome } from "lucide-react";

import { Button } from "@/app/components/ui/button";

export function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-100 w-full border-b border-border bg-background/95 backdrop-blur-lg supports-backdrop-filter:bg-background/60">
      <div className="container mx-auto px-4 md:px-8">
        <div className="flex h-16 items-center justify-between relative">
          <div className="flex items-center gap-2">
            <Link href="/" className="flex items-center gap-2">
              <Image
                src="/logo.svg"
                alt="LeetBase Logo"
                width={24}
                height={2}
              />
              <span className="font-baijamjuree text-xl font-bold tracking-tight text-foreground">
                LeetBase
              </span>
            </Link>
          </div>

          <nav className="hidden md:flex absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 items-center gap-6 text-sm font-medium text-muted-foreground">
            <Link
              href="/#features"
              className="hover:text-foreground hover:underline underline-offset-4 transition-colors"
            >
              Features
            </Link>
            <Link
              href="/faq"
              className="hover:text-foreground hover:underline underline-offset-4 transition-colors"
            >
              FAQ
            </Link>

            <Link
              href="https://github.com/Adedoyin-Emmanuel/leetbase"
              target="_blank"
              className="flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-foreground hover:underline underline-offset-4 transition-colors"
            >
              Star on GitHub
            </Link>
          </nav>

          <div className="hidden md:flex items-center gap-6">
            <Link
              href="https://chromewebstore.google.com/detail/leetbase/abpfekjolgaoolkedmagfiofdgcbdphi"
              target="_blank"
            >
              <Button className="cursor-pointer gap-2">
                <Chrome className="h-4 w-4" />
                Install Extension
              </Button>
            </Link>
          </div>

          <button
            className="md:hidden p-2 text-foreground cursor-pointer"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X /> : <Menu />}
          </button>
        </div>

        {isMobileMenuOpen && (
          <div className="md:hidden py-4 border-t border-border/40">
            <nav className="flex flex-col space-y-4">
              <Link
                href="/#features"
                className="text-muted-foreground hover:text-foreground hover:underline underline-offset-4 transition-colors font-medium text-lg"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Features
              </Link>
              <Link
                href="/faq"
                className="text-muted-foreground hover:text-foreground hover:underline underline-offset-4 transition-colors font-medium text-lg"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                FAQ
              </Link>

              <Link
                href="https://github.com/Adedoyin-Emmanuel/leetbase"
                target="_blank"
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-muted-foreground hover:text-foreground hover:underline underline-offset-4 transition-colors font-medium text-lg"
              >
                Star on GitHub
              </Link>

              <div className="flex flex-col gap-3 pt-4">
                <Link
                  href="https://chromewebstore.google.com/detail/leetbase/abpfekjolgaoolkedmagfiofdgcbdphi"
                  target="_blank"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  <Button className="w-full cursor-pointer gap-2">
                    <Chrome className="h-4 w-4" />
                    Download Extension
                  </Button>
                </Link>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
