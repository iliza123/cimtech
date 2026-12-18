import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Prototype to Production Manufacturing Partner | CIMtech",
  description:
    "Prototype to production manufacturing partner. NPI and prototype manufacturing service and low-volume precision manufacturing for startups.",
  path: "/services",
  image: "/images/services-hero.png",
  absoluteTitle: true,
});

export default function ServicesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
