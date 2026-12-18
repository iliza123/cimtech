import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { NewsletterArticle } from "@/components/NewsletterArticle";
import { articles, getArticleBySlug } from "@/content/articles";
import { pageMeta } from "@/lib/seo";

/**
 * The newsletter is its own world: /newsletter and /newsletter/<slug> sit
 * outside the (site) group, so they share the bare layout in
 * app/newsletter/layout.tsx and carry no site header, CTA or footer. Each
 * article reproduces the design of its source PDF rather than the marketing
 * theme.
 */

type NewsletterArticlePageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return articles.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({
  params,
}: NewsletterArticlePageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticleBySlug(slug);

  if (!article) {
    return pageMeta({
      title: "Newsletter — CIMtech Green Energy",
      description:
        "Editorial perspectives on engineering, advanced manufacturing and clean energy from CIMtech Green Energy.",
      path: "/newsletter",
      absoluteTitle: true,
    });
  }

  return pageMeta({
    title: article.title,
    description: article.description,
    path: `/newsletter/${article.slug}`,
    image: article.hero.src,
  });
}

export default async function NewsletterArticlePage({
  params,
}: NewsletterArticlePageProps) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);

  if (!article) notFound();

  return <NewsletterArticle article={article} />;
}
