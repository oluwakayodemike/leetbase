import { Navbar } from "@/app/(marketing)/components/marketing/navbar";
import { Footer } from "@/app/(marketing)/components/marketing/footer";

export default function MarketingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">{children}</main>
      <br />
      <br />
      <Footer />
    </div>
  );
}
