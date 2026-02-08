import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Authenticating...",
  description: "Completing your GitHub authentication for LeetBase.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function CallbackLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
