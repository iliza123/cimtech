import { NewsletterPage } from "@/components/NewsletterPage";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "October 21, 2026 CIMtech Article",
  description:
    "Read the October 21, 2026 CIMtech article: manufacturing expansion, design-for-manufacturing insight, and our partnership with Rise Mission Power.",
  path: "/newsletter/articles/october-2026",
  image: "/images/newsletter/hero-qa.png",
  absoluteTitle: true,
});

export default function October2026CimtechArticle() {
  return <NewsletterPage />;
}
