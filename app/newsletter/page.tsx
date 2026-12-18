import { NewsletterPage } from "@/components/NewsletterPage";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title:
    "CIMtech Newsletter — October 2026 | Operations Expansion & Rise Mission Power",
  description:
    "October 2026 CIMtech Newsletter: expanded 5-axis machining and injection molding, end-to-end NPI-to-scale manufacturing, Dr. Paul Ghotra’s Unlock the Power of Water, and partnership with Rise Mission Power.",
  path: "/newsletter",
  image: "/images/newsletter/hero-qa.png",
  absoluteTitle: true,
});

export default function NewsletterRoute() {
  return <NewsletterPage />;
}
