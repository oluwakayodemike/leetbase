import Link from "next/link";
import Image from "next/image";
import { Zap } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-border/40 bg-background">
      <div className="container max-w-7xl mx-auto px-4 md:px-8 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="space-y-4 md:col-span-2">
            <Link href="/" className="flex items-center gap-2">
              <Image
                src="/logo.svg"
                alt="LeetBase Logo"
                width={24}
                height={24}
              />
              <span className="font-baijamjuree text-xl font-bold tracking-tight">
                LeetBase
              </span>
            </Link>
            <p className="text-sm text-muted-foreground max-w-xs">
              The ultimate open-source LeetCode companion. Sync solutions, watch
              videos, and master algorithms.
            </p>
          </div>

          <div>
            <h3 className="font-baijamjuree font-semibold mb-4 text-sm">
              Product
            </h3>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li>
                <Link
                  href="/#features"
                  className="hover:text-foreground hover:underline underline-offset-4 transition-colors"
                >
                  Features
                </Link>
              </li>
              <li>
                <Link
                  href="/faq"
                  className="hover:text-foreground hover:underline underline-offset-4 transition-colors"
                >
                  FAQ
                </Link>
              </li>
              <li>
                <Link
                  href="https://chromewebstore.google.com/detail/leetbase/abpfekjolgaoolkedmagfiofdgcbdphi"
                  className="hover:text-foreground hover:underline underline-offset-4 transition-colors"
                >
                  Chrome Extension
                </Link>
              </li>

              <li>
                <Link
                  href="https://forms.gle/Qau5FUS8MLLRAsPW6"
                  className="hover:text-foreground hover:underline underline-offset-4 transition-colors"
                >
                  Report a bug or request a feature
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-baijamjuree font-semibold mb-4 text-sm">
              Community
            </h3>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li>
                <Link
                  href="https://github.com/Adedoyin-Emmanuel/leetbase"
                  className="hover:text-foreground hover:underline underline-offset-4 transition-colors"
                >
                  GitHub
                </Link>
              </li>
              <li>
                <Link
                  href="https://x.com/Emmysoft_Tm"
                  className="hover:text-foreground hover:underline underline-offset-4 transition-colors"
                >
                  X {"(Formerly Twitter)"}
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-border flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-muted-foreground">
          <p>© {new Date().getFullYear()} LeetBase.</p>
          <div className="flex items-center gap-1.5">
            <span>Built with</span>
            <Zap className="w-4 h-4 text-brand-accent fill-brand-accent" />
            <span>by</span>
            <Link
              href="https://adedoyin.dev"
              target="_blank"
              className="font-medium text-foreground hover:underline underline-offset-4"
            >
              Adedoyin Emmanuel Adeniyi
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
