import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PRICING_TOOLS } from "@/data/pricingTools";
import { PricingClientPage } from "./PricingClientPage";

export function generateStaticParams() {
  return PRICING_TOOLS.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const tool = PRICING_TOOLS.find((t) => t.slug === slug);
  if (!tool) return {};
  return {
    title: tool.title,
    description: tool.metaDescription,
    alternates: { canonical: `/pricing/${tool.slug}` },
    openGraph: {
      title: tool.title,
      description: tool.metaDescription,
      url: `/pricing/${tool.slug}`,
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: tool.title,
      description: tool.metaDescription,
    },
  };
}

export default async function PricingToolPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const tool = PRICING_TOOLS.find((t) => t.slug === slug);
  if (!tool) notFound();

  return <PricingClientPage tool={tool} />;
}
