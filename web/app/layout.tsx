import type { Metadata } from "next";
import { DM_Sans, Bai_Jamjuree } from "next/font/google";
import "./globals.css";

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dmsans",
  weight: ["100", "200", "300", "400", "500", "700"],
});

// eslint-disable-next-line @typescript-eslint/no-unused-vars
const baiJamjuree = Bai_Jamjuree({
  subsets: ["latin"],
  weight: ["200", "300", "400", "500", "600", "700"],
  variable: "--font-baijamjuree",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "LeetBase | Sync LeetCode Solutions to GitHub",
    template: "%s | LeetBase",
  },
  description:
    "The ultimate open-source LeetCode companion using Chrome Extension. Automatically sync your LeetCode solutions to GitHub, watch in-browser video solutions, and track your coding progress.",
  keywords: [
    "LeetCode",
    "GitHub Sync",
    "LeetCode Solutions",
    "Video Solutions",
    "Chrome Extension",
    "Developer Tools",
    "Coding Interview",
    "Algorithm",
    "Data Structures",
    "Open Source",
  ],
  authors: [{ name: "LeetBase Team" }],
  creator: "LeetBase",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://leetbase.app",
    title: "LeetBase | Sync LeetCode Solutions & Watch Videos",
    description:
      "Boost your LeetCode productivity. Sync solutions to GitHub automatically, view stats, and watch helper videos directly in your browser.",
    siteName: "LeetBase",
  },
  twitter: {
    card: "summary_large_image",
    title: "LeetBase | Sync LeetCode to GitHub",
    description:
      "The ultimate LeetCode companion. Sync solutions, watch videos, and master algorithms.",
    creator: "@leetbase",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "LeetBase",
    operatingSystem: "Chrome, Edge, Brave",
    applicationCategory: "DeveloperApplication",
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
    },
    description:
      "A Chrome extension that syncs LeetCode submissions to GitHub and provides video solutions.",
  };

  return (
    <html lang="en">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body
        className={`${dmSans.className} ${baiJamjuree.variable} antialiased font-sans`}
      >
        {children}
      </body>
    </html>
  );
}
