import type { Metadata } from "next";
import NewsList from "@/components/NewsList";
import { CTABand, PageHero } from "@/components/ui";

export const metadata: Metadata = { title: "News", description: "Partnerships, funding, research and product news from zypl.ai." };

export default function NewsPage() {
  return (
    <>
      <PageHero dark={false} eyebrow="Newsroom" title="News from the frontier." sub="Partnerships, funding, research milestones and product launches. For press enquiries: info@zypl.ai" />
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6"><NewsList /></section>
      <CTABand />
    </>
  );
}
