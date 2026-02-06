"use client";

import Image from "next/image";
import Link from "next/link";
import { Github } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Navbar() {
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

        <div className="flex items-center gap-4">
          <Link
            href="https://github.com/test/leetbase"
            target="_blank"
            className="hidden sm:block"
          >
            <Button variant="ghost" size="icon" className="cursor-pointer">
              <Github className="h-5 w-5" />
              <span className="sr-only">GitHub</span>
            </Button>
          </Link>
          <Link href="https://chrome.google.com/webstore" target="_blank">
            <Button className="cursor-pointer">Download Extension</Button>
          </Link>
        </div>
      </div>
    </header>
  );
}
