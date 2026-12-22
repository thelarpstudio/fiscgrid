import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { COST_TOOLS } from "@/data/costTools";
import { CostClientPage } from "./CostClientPage";

export function generateStaticParams() {
  return COST_TOOLS.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const tool = COST_TOOLS.find((t) => t.slug === slug);
  if (!tool) return {};
  return {
    title: tool.title,
    description: tool.metaDescription,
    alternates: { canonical: `/cost/${tool.slug}` },
    openGraph: {
      title: tool.title,
      description: tool.metaDescription,
      url: `/cost/${tool.slug}`,
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: tool.title,
      description: tool.metaDescription,
    },
  };
}

export default async function CostToolPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const tool = COST_TOOLS.find((t) => t.slug === slug);
  if (!tool) notFound();

  return <CostClientPage tool={tool} />;
}
