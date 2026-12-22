import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { FEE_TOOLS } from "@/data/feeTools";
import { FeeClientPage } from "./FeeClientPage";

export function generateStaticParams() {
  return FEE_TOOLS.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const tool = FEE_TOOLS.find((t) => t.slug === slug);
  if (!tool) return {};
  return {
    title: tool.title,
    description: tool.metaDescription,
    alternates: { canonical: `/fee/${tool.slug}` },
    openGraph: {
      title: tool.title,
      description: tool.metaDescription,
      url: `/fee/${tool.slug}`,
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: tool.title,
      description: tool.metaDescription,
    },
  };
}

export default async function FeeToolPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const tool = FEE_TOOLS.find((t) => t.slug === slug);
  if (!tool) notFound();

  return <FeeClientPage tool={tool} />;
}
