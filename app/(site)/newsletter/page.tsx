import { NewsletterArchive } from "@/components/NewsletterArchive";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "CIMtech Newsletter & Manufacturing Articles",
  description:
    "Browse CIMtech’s monthly newsletters and manufacturing articles, with updates on advanced manufacturing, engineering, and clean energy.",
  path: "/newsletter",
  image: "/images/newsletter/newsletter-hero-desktop.png",
  absoluteTitle: true,
});

export default function NewsletterArchiveRoute() {
  return <NewsletterArchive />;
}
