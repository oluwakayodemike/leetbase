import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t border-border/40 bg-background">
      <div className="container max-w-screen-xl mx-auto px-4 md:px-8 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="space-y-4 md:col-span-2">
            <span className="font-baijamjuree text-xl font-bold tracking-tight">
              LeetBase
            </span>
            <p className="text-sm text-muted-foreground max-w-xs">
              The ultimate open-source LeetCode companion. Sync solutions, watch
              videos, and master algorithms.
            </p>
          </div>

          <div>
            <h3 className="font-baijamjuree font-semibold mb-4 text-sm">Product</h3>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li>
                <Link
                  href="/#features"
                  className="hover:text-foreground transition-colors"
                >
                  Features
                </Link>
              </li>
              <li>
                <Link
                  href="/faq"
                  className="hover:text-foreground transition-colors"
                >
                  FAQ
                </Link>
              </li>
              <li>
                <Link
                  href="https://chrome.google.com/webstore"
                  className="hover:text-foreground transition-colors"
                >
                  Chrome Extension
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-baijamjuree font-semibold mb-4 text-sm">Community</h3>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li>
                <Link
                  href="https://github.com/test/leetbase"
                  className="hover:text-foreground transition-colors"
                >
                  GitHub
                </Link>
              </li>
              <li>
                <Link
                  href="#"
                  className="hover:text-foreground transition-colors"
                >
                  Twitter
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-border flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-muted-foreground">
          <p>© {new Date().getFullYear()} LeetBase.</p>
        </div>
      </div>
    </footer>
  );
}
