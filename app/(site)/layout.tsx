import { ContactCloseCTA } from "@/components/ContactCloseCTA";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";

export default function SiteLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>
      <Header />
      <main className="min-w-0">{children}</main>
      <ContactCloseCTA />
      <Footer />
    </>
  );
}
