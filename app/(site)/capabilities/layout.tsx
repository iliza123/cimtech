import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "5-Axis CNC Machining Company in Canada | CIMtech",
  description:
    "5-axis CNC machining company in Canada and AS9100D certified machine shop. CNC, molding, fabrication, 3D printing, assembly, and QA for aerospace and defence.",
  path: "/capabilities",
  image: "/images/capabilities-hero.png",
  absoluteTitle: true,
});

export default function CapabilitiesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
